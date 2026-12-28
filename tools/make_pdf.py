"""Rebuild print/pdf/*.pdf from print/sheet.html. Needs playwright and local Chrome.

Run on macOS so the rounded "Yuanti SC" font is available: python3 tools/make_pdf.py
"""

import functools
import http.server
import pathlib
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ITEMS = ("goodnight", "peekaboo", "myself", "animals", "food", "vehicles")


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main() -> None:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/print/sheet.html"
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        for item in ITEMS:
            page = browser.new_page()
            errors: list[str] = []
            page.on("pageerror", lambda e, errors=errors: errors.append(str(e)))
            page.goto(f"{base}?{item}", wait_until="networkidle")
            broken = page.evaluate(
                "[...document.images].filter((i) => !i.naturalWidth).length"
            )
            if errors or broken:
                raise SystemExit(f"{item}: errors={errors} broken images={broken}")
            out = ROOT / "print" / "pdf" / f"{item}.pdf"
            page.pdf(path=out, prefer_css_page_size=True, print_background=True)
            sheets = page.locator(".sheet").count()
            print(f"{out.name}: {sheets} sheets, {out.stat().st_size // 1024} KB")
        browser.close()
    server.shutdown()


if __name__ == "__main__":
    main()
