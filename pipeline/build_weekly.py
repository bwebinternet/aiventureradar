"""Step 3: write the weekly digest for every finished week (Mon–Sun) that does not have one yet.

Claude only sees the structured round data from data/site.json, so the text is entirely our own.
"""
import datetime as dt
from common import SITE_FILE, MODEL_WRITE, load, save, claude, parse_json

PROMPT = """You write the weekly digest of an AI funding tracker. Here are the AI funding rounds of the week {start} to {end}
(amounts in USD, null = undisclosed):

{rounds}

Write JSON only:
{{"title": "headline, max 12 words, names the biggest theme or deal",
  "intro": "2-3 short paragraphs separated by a blank line: biggest rounds, notable investors, patterns across categories. Factual, no hype, no investment advice, only facts from the data above. Do not mention category or stage labels such as \"Other AI\" or \"Other\" literally, describe what the company does instead; do not put categories in brackets."}}"""


def main():
    site = load(SITE_FILE, None)
    if site["site"].get("sample"):
        return
    today = dt.date.today()
    last_monday = today - dt.timedelta(days=today.weekday() + 7)
    have = {w["slug"] for w in site["weeks"]}
    for k in range(8):  # catch up on up to 8 missed weeks
        start = last_monday - dt.timedelta(weeks=k)
        end = start + dt.timedelta(days=6)
        y, wk, _ = start.isocalendar()
        slug = f"{y}-w{wk:02d}"
        if slug in have:
            continue
        rs = [r for r in site["rounds"] if start.isoformat() <= r["date"] <= end.isoformat()]
        if len(rs) < 3:
            continue
        names = {c["slug"]: c for c in site["companies"]}
        inv = {i["slug"]: i["name"] for i in site["investors"]}
        lines = "\n".join(
            f"- {names[r['company']]['name']} ({names[r['company']]['category']}): {r['round']}, {r['amount_usd']}, "
            f"lead: {', '.join(inv.get(s, s) for s in r.get('lead', [])) or 'n/a'}"
            for r in sorted(rs, key=lambda r: -(r.get('amount_usd') or 0)))
        out = parse_json(claude(PROMPT.format(start=start, end=end, rounds=lines), MODEL_WRITE, 1200))
        if not out:
            continue
        site["weeks"].append({"slug": slug, "start": start.isoformat(), "end": end.isoformat(), "title": out["title"],
                              "intro": out["intro"], "rounds": [r["id"] for r in rs]})
        print("weekly", slug, out["title"])
    save(SITE_FILE, site)


if __name__ == "__main__":
    main()
