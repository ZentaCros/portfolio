"""Build the research data shown on the site from the original result files.

Every research number on the site comes from here, never typed by hand.

Usage:
  python scripts/build_research_data.py <paper-a-repo> <paper-2-results-dir>

  paper-a-repo        local clone of github.com/ZentaCros/cross-biome-deforestation-da
  paper-2-results-dir results/ folder of github.com/ZentaCros/prithvi-lulc-punjab
                      (needs pipeline_fix6_fullcov/ with the final Prithvi maps)

Writes:
  src/data/paper-a.json        per-seed target F1 / AP for 6 methods x 6 transfer pairs,
                               plus in-domain F1 per site
  src/data/prithvi.json        model comparison, parameter counts and Prithvi-EO 2.0 class areas
                               2018 / 2026 (km2) for both cities
  public/data/lahore-dots.txt  Lahore 2018 and 2026 class grid for the hero animation
  public/maps/*.png            colour land-cover maps (2018, 2026) for the comparison slider
"""
import csv
import json
import statistics as st
import sys
from pathlib import Path

import numpy as np
import rasterio
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PAPER_A = Path(sys.argv[1])
P2 = Path(sys.argv[2])

# ---------------------------------------------------------------- Paper A
rows = list(csv.DictReader(open(PAPER_A / "results" / "paperA_summary.csv", encoding="utf-8")))
METHODS = [
    ("source_only", "Source-only"),
    ("bntta", "+ BN-TTA"),
    ("fda_mix50", "FDA mix50"),
    ("fda_mix50_bntta", "FDA mix50 + BN-TTA"),
    ("fda_scale1", "FDA scale 1.0"),
    ("fda_scale1_bntta", "FDA scale 1.0 + BN-TTA"),
]
SITES = ["PA", "RO", "MA"]
SEEDS = ["42", "123", "456"]


def runs(method, s, t):
    out = {}
    for r in rows:
        if r["method"] == method and r["source"] == s and r["target"] == t:
            out[r["seed"]] = r
    assert sorted(out) == sorted(SEEDS), (method, s, t, sorted(out))
    return [out[k] for k in SEEDS]


paper_a = {"seeds": [int(s) for s in SEEDS], "sites": SITES, "methods": [], "inDomainF1": {}}
for key, label in METHODS:
    m = {"key": key, "label": label, "pairs": {}}
    for s in SITES:
        for t in SITES:
            if s == t:
                continue
            rs = runs(key, s, t)
            f1 = [float(r["tgt_F1"]) for r in rs]
            ap = [float(r["tgt_AP"]) for r in rs]
            m["pairs"][f"{s}-{t}"] = {
                "f1": [round(v, 4) for v in f1],
                "ap": [round(v, 4) for v in ap],
                "f1Mean": round(st.mean(f1), 3),
                "f1Sd": round(st.stdev(f1), 3),
                "apMean": round(st.mean(ap), 3),
                "apSd": round(st.stdev(ap), 3),
            }
    paper_a["methods"].append(m)

for s in SITES:
    per_seed = []
    for seed in SEEDS:
        vals = {round(float(r["src_F1"]), 6) for r in rows
                if r["method"] == "source_only" and r["source"] == s and r["seed"] == seed}
        assert len(vals) == 1, (s, seed, vals)  # same checkpoint for both targets
        per_seed.append(vals.pop())
    paper_a["inDomainF1"][s] = {"f1": [round(v, 4) for v in per_seed], "mean": round(st.mean(per_seed), 3)}

paper_a["runs"] = len(rows)
(ROOT / "src" / "data" / "paper-a.json").write_text(json.dumps(paper_a, indent=1), encoding="utf-8")
print("paper-a.json:", len(rows), "runs")

# ---------------------------------------------------------------- Land cover
CLASSES = ["Vegetation", "Built-up", "Cropland", "Water", "Barren/Other"]
FULL = P2 / "pipeline_fix6_fullcov"
stats = json.load(open(FULL / "change_stats.json", encoding="utf-8"))
landcover = {}
for city in ["lahore", "gujranwala"]:
    c = stats[city]["classes"]
    landcover[city] = {
        "validKm2": round(stats[city]["valid_km2"], 1),
        "classes": [{"name": n, "y2018": c[n]["2018"], "y2026": c[n]["2026"],
                     "delta": c[n]["delta"], "pct": c[n]["pct"]} for n in CLASSES],
    }
# Model comparison: patch-level test metrics over 3 seeds, and full-city 2021 maps vs ESA WorldCover.
MODELS = [("unet", "unet", "U-Net", "EfficientNet-B4"), ("segformer", "segformer", "MiT-B2 + FPN", "MiT-B2"),
          ("deeplabv3", "deeplabv3", "DeepLabV3+", "ResNet-101"), ("prithvi_v2_fix6", "prithvi", "Prithvi-EO 2.0 + LoRA", "ViT, 24 blocks")]
full = json.load(open(FULL / "fullcov_results.json", encoding="utf-8"))
models = []
for run, key, label, enc in MODELS:
    t = [json.load(open(P2 / f"{run}_seed{s}" / "test_results.json", encoding="utf-8")) for s in (42, 123, 7)]
    miou = [100 * x["miou"] for x in t]
    oa = [100 * x["oa"] for x in t]
    models.append({
        "name": label, "encoder": enc,
        "patchMiou": round(st.mean(miou), 2), "patchMiouSd": round(st.stdev(miou), 2),
        "patchOa": round(st.mean(oa), 2), "patchOaSd": round(st.stdev(oa), 2),
        "lahoreMiou": full[f"lahore_2021/{key}"]["metrics_table3_mask"]["mIoU"],
        "gujMiou": full[f"gujranwala_2021/{key}"]["metrics_table3_mask"]["mIoU"],
        "gujOa": full[f"gujranwala_2021/{key}"]["metrics_table3_mask"]["OA"],
    })
params = {c["config"]: c for c in json.load(open(P2 / "prithvi_param_counts.json", encoding="utf-8"))}
r64 = [c for k, c in params.items() if c["lora_rank"] == 64 and c["unfreeze_blocks"] == 8][0]
prithvi = {"landcover": landcover, "models": models,
           "params": {"totalM": round(r64["total"] / 1e6, 1), "trainableM": round(r64["trainable"] / 1e6, 1), "pct": r64["pct"]}}
(ROOT / "src" / "data" / "prithvi.json").write_text(json.dumps(prithvi, indent=1), encoding="utf-8")
print("prithvi.json:", [(m["name"], m["patchMiou"], m["patchMiouSd"], m["gujMiou"]) for m in models], prithvi["params"])


def read(city, year):
    with rasterio.open(FULL / city / f"lulc_{city}_prithvi_{year}.tif") as d:
        return d.read(1)


# Hero grid: majority class per block, 2018 and 2026, one character per cell.
# code = 6 * class2018 + class2026 (class 5 = no data), written in base 36.
def block_mode(a, b):
    h, w = (a.shape[0] // b) * b, (a.shape[1] // b) * b
    a = a[:h, :w].reshape(h // b, b, w // b, b).transpose(0, 2, 1, 3).reshape(h // b, w // b, b * b)
    a = np.where(a == 255, 5, a).astype(np.int64)
    counts = np.stack([(a == k).sum(-1) for k in range(6)], -1)
    nodata_major = counts[..., 5] > (b * b) // 2
    counts[..., 5] = -1
    out = counts.argmax(-1)
    out[nodata_major] = 5
    return out


B = 32  # 320 m cells
g18, g26 = block_mode(read("lahore", 2018), B), block_mode(read("lahore", 2026), B)
codes = 6 * g18 + g26
alphabet = "0123456789abcdefghijklmnopqrstuvwxyz"
text = "\n".join("".join(alphabet[v] for v in row) for row in codes)
(ROOT / "public" / "data" / "lahore-dots.txt").write_text(text, encoding="utf-8")
valid = g18 != 5
new_bu = valid & (g18 != 1) & (g26 == 1)
print(f"lahore-dots.txt: {codes.shape[1]}x{codes.shape[0]} cells, {int(valid.sum())} valid, "
      f"built-up 2018 {int((g18 == 1).sum())} -> 2026 {int((g26 == 1).sum())}, new {int(new_bu.sum())}")

# Colour maps for the slider (downsampled by majority vote, palette PNG).
PALETTE = {0: (52, 135, 74), 1: (226, 76, 52), 2: (232, 196, 82), 3: (56, 128, 214), 4: (150, 122, 96)}
for city in ["lahore", "gujranwala"]:
    for year in [2018, 2026]:
        g = block_mode(read(city, year), 5)  # 50 m cells
        img = Image.new("P", (g.shape[1], g.shape[0]))
        pal = [0, 0, 0] * 256
        for k, rgb in PALETTE.items():
            pal[k * 3:k * 3 + 3] = rgb
        img.putpalette(pal)
        idx = np.where(g == 5, 255, g).astype(np.uint8)
        img.putdata(idx.flatten().tolist())
        img.info["transparency"] = 255
        out = ROOT / "public" / "maps" / f"{city}-{year}.png"
        img.save(out, optimize=True, transparency=255)
        print(out.name, img.size, out.stat().st_size // 1024, "KB")
