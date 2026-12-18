from PIL import Image
import glob
import os

BAR = (27, 26, 23)
TOL = 8


def bar_fraction(im):
    top = im.crop((0, 0, im.width, 36)).convert("RGB")
    px = list(top.getdata())
    n = sum(1 for r, g, b in px if abs(r - BAR[0]) <= TOL and abs(g - BAR[1]) <= TOL and abs(b - BAR[2]) <= TOL)
    return n / len(px)


files = sorted(glob.glob("demos/*/thumb.webp"))
assert len(files) == 58, "expected 58 thumbnails, found %d" % len(files)
changed = []
for f in files:
    im = Image.open(f).convert("RGB")
    assert im.size == (1280, 800), "%s has unexpected size %s" % (f, im.size)
    if bar_fraction(im) > 0.8:
        out = im.crop((0, 36, im.width, im.height)).resize((1280, 800), Image.LANCZOS)
        out.save(f, "WEBP", quality=86, method=6)
        changed.append(f)
print("cropped", len(changed), "thumbnails")
assert len(changed) == 30, "expected 30 thumbnails with the bar, cropped %d" % len(changed)
for f in files:
    im = Image.open(f).convert("RGB")
    assert im.size == (1280, 800), f
    assert bar_fraction(im) <= 0.6, "%s still has a dark bar at the top" % f
    size = os.path.getsize(f)
    assert size < 200 * 1024, "%s is too large: %d" % (f, size)

app = open("app.js", encoding="utf-8").read()
old_app = '      img.loading = "lazy";\n      img.alt = "";\n      img.addEventListener("load", function () { thumb.classList.add("is-loaded"); });'
new_app = '      img.loading = "lazy";\n      img.decoding = "async";\n      img.alt = "";\n      thumb.classList.add("has-thumb");\n      img.addEventListener("load", function () { thumb.classList.add("is-loaded"); });'
assert app.count(old_app) == 1, "app.js target block not found exactly once"
open("app.js", "w", encoding="utf-8").write(app.replace(old_app, new_app))

css = open("styles.css", encoding="utf-8").read()
old_css = '  font-family:var(--display);font-size:1.05rem;color:#8a7f6d;letter-spacing:-.01em;\n}\n.card-body{'
new_css = '  font-family:var(--display);font-size:1.05rem;color:#8a7f6d;letter-spacing:-.01em;\n}\n.thumb.has-thumb.is-loaded .thumb-fallback{display:none}\n.card-body{'
assert css.count(old_css) == 1, "styles.css target block not found exactly once"
open("styles.css", "w", encoding="utf-8").write(css.replace(old_css, new_css))
print("updated app.js and styles.css")
