"""Step 2: let Claude read each inbox item and turn real AI funding rounds into structured data.

- Fetches the article text (falls back to the RSS teaser), asks Claude for a strict JSON record.
- Merges the result into data/site.json: new companies and investors get their own pages,
  a second report of the same round adds sources and investors instead of creating a duplicate.
- The summary is written by Claude in its own words (no quotes from the article).
"""
import argparse, datetime as dt, re
import requests
from bs4 import BeautifulSoup
from common import DATA, SITE_FILE, MODEL_EXTRACT, CATEGORIES, STAGES, load, save, slugify, claude, parse_json

PROMPT = """You extract startup funding data from a news article for a database of AI funding rounds.

Article title: {title}
Publisher: {publisher}
Published: {published}
Article text:
<<<
{text}
>>>

Decide whether the article announces a specific, completed or newly announced funding round raised by a company whose
core product is artificial intelligence (models, agents, AI infrastructure or chips, or a product built around AI).
Not funding: acquisitions, IPOs, funds being raised by VCs, grants under $1M, opinion pieces, round-ups of many deals.

Reply with JSON only:
{{
 "is_ai_funding": true/false,
 "company": "company name as commonly written, without legal suffixes like Inc., Ltd., GmbH",
 "company_website": "https://... or null",
 "company_one_liner": "what the company does, max 20 words, own words",
 "category": one of {categories},
 "country": "ISO 3166-1 alpha-2 code of the headquarters or null",
 "round": one of {stages},
 "amount_usd": number in US dollars (convert other currencies at today's approximate rate) or null if undisclosed,
 "announced": "YYYY-MM-DD",
 "lead_investors": ["names"],
 "investors": ["all named investors including leads"],
 "summary": "1-2 sentences in your own words: who raised what and what the money is for. Max 45 words. No quotes from the article."
}}
Only use facts stated in the article. If a field is not stated, use null or an empty list."""


def article_text(url, teaser):
    try:
        r = requests.get(url, timeout=20, headers={"User-Agent": "AIVentureRadarBot/1.0 (+https://aiventureradar.com/about/)"})
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
        for t in soup(["script", "style", "nav", "header", "footer", "aside", "form"]):
            t.decompose()
        body = soup.find("article") or soup.body or soup
        text = re.sub(r"\s+", " ", body.get_text(" ")).strip()
        return text[:7000] if len(text) > 300 else teaser
    except Exception:  # noqa: BLE001
        return teaser


def ensure_investor(site, name):
    slug = slugify(name)
    if not slug:
        return None
    if not any(i["slug"] == slug for i in site["investors"]):
        site["investors"].append({"slug": slug, "name": name.strip(), "type": "Investor"})
    return slug


LEGAL = re.compile(r"[,\s]+(inc|incorporated|corp|corporation|ltd|limited|llc|gmbh|ag|sas|sa|bv|b\.v|oy|ab|plc|co)\.?$", re.I)


def clean_name(n):
    n = n.strip()
    while LEGAL.search(n):
        n = LEGAL.sub("", n).strip()
    return n


def merge(site, rec, item):
    rec["company"] = clean_name(rec["company"])
    cslug = slugify(rec["company"])
    comp = next((c for c in site["companies"] if c["slug"] == cslug), None)
    if not comp:
        comp = {"slug": cslug, "name": rec["company"].strip(), "category": rec.get("category") or "Other AI",
                "country": rec.get("country"), "website": rec.get("company_website"),
                "description": rec.get("company_one_liner") or ""}
        site["companies"].append(comp)
    else:
        comp["website"] = comp.get("website") or rec.get("company_website")
        comp["country"] = comp.get("country") or rec.get("country")

    leads = [s for s in (ensure_investor(site, n) for n in rec.get("lead_investors") or []) if s]
    invs = [s for s in (ensure_investor(site, n) for n in rec.get("investors") or []) if s]
    invs = list(dict.fromkeys(leads + invs))
    date = rec.get("announced") or item.get("published") or dt.date.today().isoformat()
    source = {"title": item["title"], "url": item["url"], "publisher": item["publisher"]}

    # Same company + same stage within 60 days = same round reported again
    for r in site["rounds"]:
        if r["company"] == cslug and r["round"] == rec["round"] and \
                abs((dt.date.fromisoformat(r["date"]) - dt.date.fromisoformat(date)).days) <= 60:
            if source["url"] not in {s["url"] for s in r["sources"]}:
                r["sources"].append(source)
            r["investors"] = list(dict.fromkeys(r["investors"] + invs))
            r["lead"] = list(dict.fromkeys(r.get("lead", []) + leads))
            r["amount_usd"] = r.get("amount_usd") or rec.get("amount_usd")
            return "merged"
    site["rounds"].append({"id": f"{cslug}-{slugify(rec['round'])}-{date[:7]}", "company": cslug, "round": rec["round"],
                           "amount_usd": rec.get("amount_usd"), "date": date, "lead": leads, "investors": invs,
                           "summary": rec["summary"], "sources": [source]})
    return "new"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--max", type=int, default=40, help="max articles per run (cost limit)")
    a = ap.parse_args()
    site = load(SITE_FILE, None)
    if site["site"].get("sample"):  # first real run: drop the placeholder data
        site.update(companies=[], investors=[], rounds=[], weeks=[])
        site["site"]["sample"] = False
    inbox = load(DATA / "inbox.json", [])
    seen = load(DATA / "seen.json", [])
    stats = {"new": 0, "merged": 0, "skipped": 0, "error": 0}
    rest = []
    for n, item in enumerate(inbox):
        if n >= a.max:
            rest.append(item)
            continue
        try:
            text = article_text(item["url"], item.get("teaser", ""))
            reply = claude(PROMPT.format(title=item["title"], publisher=item["publisher"], published=item.get("published"),
                                         text=text, categories=CATEGORIES, stages=STAGES), MODEL_EXTRACT, 900)
            rec = parse_json(reply) or {}
            if rec.get("is_ai_funding") and rec.get("company") and rec.get("round") and rec.get("summary"):
                if rec["round"] not in STAGES:
                    rec["round"] = "Other"
                if rec.get("category") not in CATEGORIES:
                    rec["category"] = "Other AI"
                stats[merge(site, rec, item)] += 1
                print(f"+ {rec['company']} {rec['round']} {rec.get('amount_usd')}")
            else:
                stats["skipped"] += 1
            seen.append(item["id"])
        except Exception as e:  # noqa: BLE001 – keep the item for the next run
            stats["error"] += 1
            rest.append(item)
            print(f"! {item['url']}: {e}")
    site["site"]["updated"] = dt.date.today().isoformat()
    save(SITE_FILE, site)
    save(DATA / "inbox.json", rest)
    save(DATA / "seen.json", seen[-5000:])
    print(stats)


if __name__ == "__main__":
    main()
