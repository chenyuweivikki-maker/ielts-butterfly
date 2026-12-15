#!/usr/bin/env python3
"""Generate PWA icons, splash screen and the macOS icon from assets/butterfly.svg."""
from __future__ import annotations

import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
DESKTOP = ROOT / "desktop"


def run(args: list[str]) -> None:
    subprocess.run(args, check=True)


def mascot_inner() -> str:
    svg = (ASSETS / "butterfly.svg").read_text(encoding="utf-8")
    inner = re.sub(r"^.*?<svg[^>]*>", "", svg, count=1, flags=re.S)
    inner = re.sub(r"</svg>\s*$", "", inner, flags=re.S)
    return inner


def icon_art(w: int = 1024, h: int = 1024) -> str:
    inner = mascot_inner()
    return f"""
    <defs>
      <linearGradient id="blush" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="#fff6fb"/>
        <stop offset="0.58" stop-color="#ffd9e9"/>
        <stop offset="1" stop-color="#f5a8c7"/>
      </linearGradient>
      <radialGradient id="glow" cx=".5" cy=".35" r=".62">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="{w}" height="{h}" fill="url(#blush)"/>
    <circle cx="512" cy="438" r="420" fill="url(#glow)"/>
    <circle cx="808" cy="184" r="190" fill="#ffffff" opacity=".3"/>
    <circle cx="152" cy="770" r="230" fill="#f07fa8" opacity=".13"/>
    <path d="M-20 884 C152 820 278 942 438 890 C600 838 698 782 842 834 C936 868 1000 862 1060 836 L1060 1100 L-20 1100Z" fill="#f8a7c5" opacity=".32"/>
    <path d="M-20 944 C150 890 262 990 430 946 C606 900 710 870 840 908 C946 938 1000 932 1060 906 L1060 1100 L-20 1100Z" fill="#f48ab1" opacity=".22"/>
    <path d="M160 164 c7 38 21 52 59 59 -38 7 -52 21 -59 59 -7 -38 -21 -52 -59 -59 38 -7 52 -21 59 -59z" fill="#ffffff" opacity=".55"/>
    <path d="M884 720 c5 26 14 35 40 40 -26 5 -35 14 -40 40 -5 -26 -14 -35 -40 -40 26 -5 35 -14 40 -40z" fill="#ffffff" opacity=".5"/>
    <g transform="translate(176 194) scale(2.56)">{inner}</g>
    <rect x="356" y="812" width="312" height="148" rx="74" fill="#ffffff" opacity=".92"/>
    <text x="512" y="920" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="138" font-weight="800" fill="#c95681" letter-spacing="-5">7.5</text>
    """


def icon_svg(mark: str) -> str:
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{mark}</svg>'


def make_splash() -> None:
    inner = mascot_inner()
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1290" height="2796" viewBox="0 0 1290 2796">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stop-color="#fff8fb"/>
          <stop offset=".48" stop-color="#ffe8f2"/>
          <stop offset="1" stop-color="#f7bfd8"/>
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".28" r=".7">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".96"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1290" height="2796" fill="url(#bg)"/>
      <circle cx="1080" cy="340" r="460" fill="url(#glow)"/>
      <ellipse cx="170" cy="520" rx="380" ry="100" fill="#ffffff" opacity=".5"/>
      <ellipse cx="1010" cy="720" rx="330" ry="88" fill="#ffffff" opacity=".4"/>
      <circle cx="190" cy="1160" r="22" fill="none" stroke="#f3a5c3" stroke-width="4" opacity=".45"/>
      <circle cx="1070" cy="1330" r="14" fill="#ffffff" opacity=".65"/>
      <circle cx="176" cy="1540" r="10" fill="#f19dbe" opacity=".45"/>
      <circle cx="1112" cy="1600" r="30" fill="none" stroke="#f3a5c3" stroke-width="4" opacity=".35"/>
      <path d="M-60 2360 C200 2240 420 2480 670 2360 C920 2240 1120 2320 1350 2240 L1350 2800 L-60 2800Z" fill="#f7b0cb" opacity=".35"/>
      <path d="M-60 2470 C200 2380 430 2600 690 2490 C920 2390 1110 2460 1350 2400 L1350 2800 L-60 2800Z" fill="#ef90b5" opacity=".22"/>
      <g transform="translate(155 720) scale(3.76)">{inner}</g>
      <text x="645" y="1860" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="112" font-weight="900" fill="#4a2c3d" letter-spacing="2">蝶变 7.5</text>
      <text x="645" y="1974" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="46" font-weight="500" fill="#b85a82">60 天 · 破茧向 7.5</text>
      <text x="645" y="2608" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="30" fill="#b78399">每天一小时，把耳朵和嘴巴叫醒</text>
      <path d="M210 226 c8 46 25 63 71 71 -46 8 -63 25 -71 71 -8 -46 -25 -63 -71 -71 46 -8 63 -25 71 -71z" fill="#ffffff" opacity=".45"/>
    </svg>
    """
    src = ASSETS / "splash-source.svg"
    src.write_text(svg, encoding="utf-8")
    run(["rsvg-convert", "-w", "1290", "-h", "2796", str(src), "-o", str(ASSETS / "splash-1290x2796.png")])


def make_desktop() -> None:
    inner = mascot_inner()
    # 1024x1024 with transparent margin and a rounded-square macOS icon.
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
      <defs>
        <clipPath id="clip"><rect x="86" y="86" width="852" height="852" rx="196"/></clipPath>
        <linearGradient id="blush" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stop-color="#fff6fb"/><stop offset=".58" stop-color="#ffd9e9"/><stop offset="1" stop-color="#f5a8c7"/>
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".35" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <g clip-path="url(#clip)">
        <rect x="86" y="86" width="852" height="852" fill="url(#blush)"/>
        <circle cx="512" cy="432" r="360" fill="url(#glow)"/>
        <circle cx="770" cy="224" r="160" fill="#fff" opacity=".3"/>
        <circle cx="220" cy="734" r="190" fill="#f07fa8" opacity=".14"/>
        <path d="M60 790 C192 738 300 840 425 794 C554 746 660 712 770 760 C840 790 904 782 960 760 L960 980 L60 980Z" fill="#f8a7c5" opacity=".3"/>
        <g transform="translate(226 234) scale(2.1)">{inner}</g>
        <rect x="380" y="744" width="264" height="124" rx="62" fill="#fff" opacity=".93"/>
        <text x="512" y="834" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="115" font-weight="800" fill="#c95681" letter-spacing="-4">7.5</text>
      </g>
    </svg>
    """
    (DESKTOP / "icon-mac.svg").write_text(svg, encoding="utf-8")
    run(["rsvg-convert", "-w", "1024", "-h", "1024", str(DESKTOP / "icon-mac.svg"), "-o", str(DESKTOP / "icon-mac.png")])

    iconset = DESKTOP / "AppIcon.iconset"
    if iconset.exists():
        shutil.rmtree(iconset)
    iconset.mkdir()
    mapping = {
        "icon_16x16.png": 16, "icon_16x16@2x.png": 32,
        "icon_32x32.png": 32, "icon_32x32@2x.png": 64,
        "icon_128x128.png": 128, "icon_128x128@2x.png": 256,
        "icon_256x256.png": 256, "icon_256x256@2x.png": 512,
        "icon_512x512.png": 512, "icon_512x512@2x.png": 1024,
    }
    for name, size in mapping.items():
        run(["rsvg-convert", "-w", str(size), "-h", str(size), str(DESKTOP / "icon-mac.svg"), "-o", str(iconset / name)])
    run(["iconutil", "-c", "icns", str(iconset), "-o", str(DESKTOP / "AppIcon.icns")])
    shutil.rmtree(iconset)


def main() -> None:
    art = icon_art()
    (ASSETS / "icon-source.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{art}</svg>', encoding="utf-8")
    for size in (180, 192, 512, 1024):
        out = ASSETS / ("apple-touch-icon.png" if size == 180 else f"icon-{size}.png")
        run(["rsvg-convert", "-w", str(size), "-h", str(size), str(ASSETS / "icon-source.svg"), "-o", str(out)])
    run(["rsvg-convert", "-w", "512", "-h", "512", str(ASSETS / "icon-source.svg"), "-o", str(ASSETS / "icon-maskable-512.png")])
    make_splash()
    make_desktop()
    print("butterfly icons, splash and macOS icon done")


if __name__ == "__main__":
    main()
