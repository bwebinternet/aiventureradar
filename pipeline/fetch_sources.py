"""Step 1: read the RSS feeds and keep new items that look like funding news.

Writes pipeline/data/inbox.json (items still to be processed). Already seen URLs are remembered in seen.json.
"""
import hashlib, time, re, argparse
import feedparser
from common import DATA, load, save, ROOT

FUND = re.compile(r"\b(rais(es|ed|ing)|funding|seed|series [a-h]|round|valuation|backed|investment|secures?|closes?)\b", re.I)
AI = re.compile(r"\b(ai|a\.i\.|artificial intelligence|machine learning|llm|genai|generative|agent(s|ic)?|model(s)?|neural|robot\w*|autonomous|copilot|gpu|inference)\b", re.I)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=4, help="only items from the last N days")
    a = ap.parse_args()
    feeds = load(ROOT / "pipeline" / "sources.json", {})["feeds"]
    seen = set(load(DATA / "seen.json", []))
    inbox = load(DATA / "inbox.json", [])
    known = {i["id"] for i in inbox}
    cutoff = time.time() - a.days * 86400
    added = 0
    for f in feeds:
        try:
            d = feedparser.parse(f["url"], agent="AIVentureRadarBot/1.0 (+https://aiventureradar.com/about/)")
        except Exception as e:  # noqa: BLE001
            print(f"! {f['name']}: {e}")
            continue
        for e in d.entries:
            url = e.get("link", "")
            iid = hashlib.sha1(url.encode()).hexdigest()[:16]
            if not url or iid in seen or iid in known:
                continue
            ts = e.get("published_parsed") or e.get("updated_parsed")
            if ts and time.mktime(ts) < cutoff:
                continue
            text = f"{e.get('title', '')} {re.sub('<[^>]+>', ' ', e.get('summary', ''))}"
            if not (FUND.search(text) and AI.search(text)):
                continue
            inbox.append({"id": iid, "url": url, "title": e.get("title", "").strip(), "publisher": f["name"],
                          "published": time.strftime("%Y-%m-%d", ts) if ts else None,
                          "teaser": re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", e.get("summary", ""))).strip()[:1500]})
            known.add(iid)
            added += 1
        print(f"{f['name']}: {len(d.entries)} entries")
    save(DATA / "inbox.json", inbox)
    print(f"{added} new candidate items, {len(inbox)} in inbox")


if __name__ == "__main__":
    main()
