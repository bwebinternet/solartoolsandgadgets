#!/usr/bin/env python3
"""
Fills the spec columns of every guide (e.g. Lumens / Runtime / Battery) from the full Amazon product page.

Product titles rarely state every spec, so for each Amazon pick with missing values this script loads the product
details by ASIN (SerpAPI engine amazon_product: bullet points, technical details) and lets Claude read the values off
that text. Values that the product page does not state stay empty – nothing is guessed or converted.
Each pick is looked up once (flag "specs_checked"); --force checks all again.

Environment: ANTHROPIC_API_KEY, SERPAPI_KEY
"""
import argparse, json, os, re
import requests
from common import SITE_FILE, MODEL_EXTRACT, load, save, claude, parse_json, tidy_spec

PROMPT = """Read the product information below and fill in these spec fields: {keys}.
Reply with JSON only: {{"<field>": "value with unit" or null}}.
Rules: copy values as stated (e.g. "20,000 mAh", "2.5 W", "430 g", "50 lm", "8-10 h", "1200 mAh Ni-MH", "8-pack").
Use null when the text does not clearly state the value. Never estimate, convert or combine numbers.
If a value is given per light or per unit, keep that wording short (e.g. "30 lm each").

Product information:
{text}"""

KEEP = ("title", "about_item", "feature_bullets", "highlights", "specifications", "product_details", "item_specifications",
        "technical_details", "product_information", "product_overview", "details", "description")


def asin(url):
    m = re.search(r"/dp/([A-Z0-9]{10})", url or "")
    return m.group(1) if m else None


def product_text(a):
    d = requests.get("https://serpapi.com/search.json", timeout=60, params={
        "engine": "amazon_product", "asin": a, "amazon_domain": "amazon.com", "api_key": os.environ["SERPAPI_KEY"]}).json()
    pr = d.get("product_results") or d
    parts = {k: pr[k] for k in KEEP if pr.get(k)}
    for k in KEEP:  # some fields sit next to product_results
        if k not in parts and d.get(k):
            parts[k] = d[k]
    return json.dumps(parts, ensure_ascii=False)[:6000]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    if not os.environ.get("SERPAPI_KEY"):
        print("Kein SERPAPI_KEY – übersprungen.")
        return
    site = load(SITE_FILE, None)
    filled = 0
    for g in site["guides"]:
        keys = g.get("spec_keys") or []
        for p in g["picks"]:
            have = {s["k"] for s in p.get("specs") or []}
            if not keys or have >= set(keys) or (p.get("specs_checked") and not a.force):
                continue
            code = asin(p.get("url"))
            p["specs_checked"] = True
            if not code:
                continue
            try:
                text = product_text(code)
                vals = parse_json(claude(PROMPT.format(keys=", ".join(keys), text=text), MODEL_EXTRACT, 400)) or {}
            except Exception as e:  # noqa: BLE001
                print("  failed:", p["name"][:40], e)
                continue
            old = {s["k"]: s["v"] for s in p.get("specs") or []}
            for k in keys:
                v = vals.get(k)
                if k not in old and v not in (None, "", "null"):
                    old[k] = tidy_spec(v)
            p["specs"] = [{"k": k, "v": old[k]} for k in keys if k in old]
            filled += 1
            print(f"  {g['slug']}: {p['name'][:40]} → {p['specs']}")
    save(SITE_FILE, site)
    print(f"Specs ergänzt: {filled} Produkte")


if __name__ == "__main__":
    main()
