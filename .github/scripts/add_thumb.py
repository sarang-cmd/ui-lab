#!/usr/bin/env python3
"""Add the thumb field to the meta.json files for ranks 41 to 50."""
import json
import os

SLUGS = [
    "haven-smart-home",
    "alder-returns",
    "overlay-kit",
    "ledger-gradebook",
    "kith-waitlist",
    "product-tour-overlay",
    "ridgeline-trail-map",
    "morrow-team-access",
    "halcyon-type-specimen",
    "urban-population-towers",
]

for slug in SLUGS:
    p = os.path.join("demos", slug, "meta.json")
    m = json.load(open(p, encoding="utf-8"))
    m["thumb"] = "thumb.webp"
    with open(p, "w", encoding="utf-8", newline="") as f:
        f.write(json.dumps(m, ensure_ascii=False, indent=2) + "\n")
    print("updated", p)
