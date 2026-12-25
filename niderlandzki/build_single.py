#!/usr/bin/env python3
"""Składa całą aplikację w jeden plik holenderski.html (bez zależności)."""
import base64, json, pathlib
d = pathlib.Path(__file__).parent
rd = lambda n: (d / n).read_text(encoding="utf8")
b64 = lambda n: base64.b64encode((d / n).read_bytes()).decode()
manifest = json.loads(rd("manifest.webmanifest"))
for ic in manifest["icons"]:
    ic["src"] = "data:image/png;base64," + b64(ic["src"])
manifest["start_url"] = "."
manifest.pop("scope", None)
man_uri = "data:application/manifest+json;base64," + base64.b64encode(json.dumps(manifest).encode()).decode()
html = rd("index.html")
html = html.replace('href="manifest.webmanifest"', f'href="{man_uri}"')
html = html.replace('<link rel="icon" href="icons/icon-192.png">', f'<link rel="icon" href="data:image/png;base64,{b64("icons/icon-192.png")}">')
html = html.replace('href="icons/apple-touch-icon.png"', f'href="data:image/png;base64,{b64("icons/apple-touch-icon.png")}"')
html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>\n{rd('style.css')}\n</style>")
for js in ("rules.js", "vocab.js", "quiz.js", "app.js"):
    html = html.replace(f'<script src="{js}"></script>', f"<script>\n{rd(js)}\n</script>")
assert 'src="' not in html.replace('data:', ''), "zostały zewnętrzne zasoby"
(d / "holenderski.html").write_text(html, encoding="utf8")
print("OK", len(html) // 1024, "KB")
