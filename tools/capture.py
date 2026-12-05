#!/usr/bin/env python3
"""
Capture-only tooling for দৃষ্টি Pay. NOT part of the deployed site and not a
runtime dependency — nothing in index.html, styles.css or app.js imports it.

It drives the finished static mockup in a headless browser, writes frame PNGs,
and builds docs/media/demo.gif with an FFmpeg palette pass.

Usage (from the repository root):
    pip install playwright && python -m playwright install chromium
    python tools/capture.py

Requires FFmpeg on PATH for the GIF step. Bangla text renders only if the
machine has a Bengali font installed (e.g. Noto Sans Bengali).
"""
import asyncio, pathlib, shutil, subprocess, sys

ROOT   = pathlib.Path(__file__).resolve().parent.parent
MEDIA  = ROOT / "docs" / "media"
FRAMES = ROOT / ".capture-frames"
URL    = (ROOT / "index.html").as_uri()
W, H   = 1360, 1300
FPS    = 10
GIF_W  = 900

HOLDS = {
    "masked_start":   1.0,
    "listening":      1.7,
    "choice_locked":  1.2,
    "reveal":         1.3,
    "choice_open":    1.1,
    "verify":         1.2,
    "review":         1.9,
    "authorize":      1.4,
    "complete":       1.8,
}

async def run():
    from playwright.async_api import async_playwright
    if FRAMES.exists():
        shutil.rmtree(FRAMES)
    FRAMES.mkdir(parents=True)
    MEDIA.mkdir(parents=True, exist_ok=True)
    n = 0

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(viewport={"width": W, "height": H}, device_scale_factor=1)
        page = await ctx.new_page()
        await page.goto(URL, wait_until="networkidle")

        # Park the desk under the sticky header, then never scroll again so
        # every frame shares one fixed clip (a GIF needs constant dimensions).
        await page.evaluate(
            "window.scrollTo(0, document.querySelector('.desk').getBoundingClientRect().top "
            "+ window.scrollY - 24)")
        await page.wait_for_timeout(700)
        box = await page.locator(".desk").bounding_box()
        clip = {"x": max(0, box["x"] - 10), "y": max(0, box["y"] - 10),
                "width": min(W, box["width"] + 20), "height": 1060}

        async def park():
            await page.evaluate(
                "window.scrollTo(0, document.querySelector('.desk').getBoundingClientRect().top "
                "+ window.scrollY - 132)")
            await page.wait_for_timeout(120)

        async def hold(key):
            nonlocal n
            await park()
            for _ in range(int(HOLDS[key] * FPS)):
                n += 1
                await page.screenshot(path=str(FRAMES / f"f{n:04d}.png"), clip=clip)
                await page.wait_for_timeout(int(1000 / FPS))

        await hold("masked_start")
        await page.click("#startBtn")
        await hold("listening")
        await hold("choice_locked")
        await page.click("#privacyToggle")
        await hold("reveal")
        await hold("choice_open")
        await page.click("[data-pick='ahmed']")
        await hold("verify")
        await page.click("[data-action='verify']")
        await hold("review")
        await page.click("[data-action='toauth']")
        await hold("authorize")
        await page.click("[data-action='approve']")
        await hold("complete")

        await page.screenshot(path=str(MEDIA / "demo-poster.png"), clip=clip)
        await browser.close()
    return n

def build_gif():
    pal = FRAMES / "palette.png"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS),
        "-i", str(FRAMES / "f%04d.png"),
        "-vf", f"scale={GIF_W}:-1:flags=lanczos,palettegen=max_colors=128:stats_mode=diff",
        str(pal)], check=True)
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS),
        "-i", str(FRAMES / "f%04d.png"), "-i", str(pal),
        "-lavfi", f"scale={GIF_W}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4",
        "-loop", "0", str(MEDIA / "demo.gif")], check=True)
    shutil.rmtree(FRAMES, ignore_errors=True)

if __name__ == "__main__":
    frames = asyncio.run(run())
    print(f"captured {frames} frames")
    if shutil.which("ffmpeg"):
        build_gif()
        gif = MEDIA / "demo.gif"
        print(f"wrote {gif} ({gif.stat().st_size/1024:.0f} KB)")
    else:
        print("FFmpeg not found — frames kept in .capture-frames/", file=sys.stderr)
