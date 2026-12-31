#!/usr/bin/env python3
"""Generate dreamy-blue PWA icons, splash screen and macOS icon from assets/butterfly.svg."""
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
      <linearGradient id="sky" x1="0" y1="0" x2="0.95" y2="1">
        <stop offset="0" stop-color="#f7fcff"/>
        <stop offset=".3" stop-color="#dff2ff"/>
        <stop offset=".6" stop-color="#c3dcff"/>
        <stop offset=".82" stop-color="#b8c4ff"/>
        <stop offset="1" stop-color="#cdbdf6"/>
      </linearGradient>
      <radialGradient id="moonAura" cx=".5" cy=".44" r=".58">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".92"/>
        <stop offset=".48" stop-color="#eaf6ff" stop-opacity=".45"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="bfAura" cx=".5" cy=".5" r=".55">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".6"/>
        <stop offset=".65" stop-color="#b8e6ff" stop-opacity=".18"/>
        <stop offset="1" stop-color="#b8e6ff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="auroraA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a1f2ff" stop-opacity="0"/>
        <stop offset=".38" stop-color="#9eeeff" stop-opacity=".5"/>
        <stop offset=".68" stop-color="#b7a8ff" stop-opacity=".36"/>
        <stop offset="1" stop-color="#d6c2ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="auroraB" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d6c8ff" stop-opacity="0"/>
        <stop offset=".5" stop-color="#c7b6ff" stop-opacity=".44"/>
        <stop offset="1" stop-color="#9cddff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
        <stop offset=".58" stop-color="#f0faff" stop-opacity=".82"/>
        <stop offset="1" stop-color="#d7ebff" stop-opacity=".8"/>
      </linearGradient>
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".1"/>
        <stop offset=".45" stop-color="#ffffff" stop-opacity=".65"/>
        <stop offset="1" stop-color="#e1c8ff" stop-opacity=".28"/>
      </linearGradient>
      <filter id="blurBig" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="42"/></filter>
      <filter id="blurMid" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="pillGlow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="24" flood-color="#5477de" flood-opacity=".25"/></filter>
      <filter id="starGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>
    </defs>
    <rect width="{w}" height="{h}" fill="url(#sky)"/>
    <path d="M-120 820 C80 560 300 850 520 590 C660 430 770 560 1140 250 L1140 1120 L-120 1120Z" fill="url(#auroraA)" opacity=".75" filter="url(#blurBig)"/>
    <path d="M-120 360 C120 520 280 250 500 390 C650 480 820 320 1140 500 L1140 -100 L-120 -100Z" fill="url(#auroraB)" opacity=".65" filter="url(#blurBig)"/>
    <circle cx="512" cy="432" r="430" fill="url(#moonAura)"/>
    <circle cx="512" cy="432" r="356" fill="none" stroke="url(#ring)" stroke-width="3" stroke-dasharray="2 15" stroke-linecap="round" opacity=".75"/>
    <path d="M838 132 C925 176 942 320 842 398 C880 330 858 220 800 188 C808 166 820 148 838 132Z" fill="#fff4cf" opacity=".6"/>
    <path d="M-80 954 C120 862 270 974 460 924 C650 872 770 830 936 884 C1010 908 1090 892 1120 874 L1120 1140 L-80 1140Z" fill="#ffffff" opacity=".35" filter="url(#blurMid)"/>
    <path d="M-80 1034 C160 956 300 1048 500 1008 C700 968 840 924 1130 986 L1130 1170 L-80 1170Z" fill="#ffffff" opacity=".25" filter="url(#blurMid)"/>
    <g fill="#ffffff">
      <circle cx="116" cy="224" r="4.5" opacity=".85"/>
      <circle cx="184" cy="132" r="2.5" opacity=".7"/>
      <circle cx="300" cy="238" r="3.2" opacity=".65"/>
      <circle cx="906" cy="576" r="4" opacity=".7"/>
      <circle cx="790" cy="668" r="2.6" opacity=".65"/>
      <circle cx="172" cy="590" r="2.2" opacity=".55"/>
      <circle cx="940" cy="774" r="3.4" opacity=".55"/>
      <circle cx="706" cy="146" r="3" opacity=".6"/>
    </g>
    <g fill="#fff9da">
      <circle cx="632" cy="90" r="5" opacity=".9"/>
      <circle cx="980" cy="302" r="4" opacity=".7"/>
      <circle cx="184" cy="904" r="3" opacity=".7"/>
    </g>
    <g fill="#ffffff" opacity=".75" filter="url(#starGlow)">
      <path d="M76 298 c7 40 22 55 62 62 -40 7 -55 22 -62 62 -7 -40 -22 -55 -62 -62 40 -7 55 -22 62 -62z"/>
      <path d="M924 720 c6 34 19 47 53 53 -34 6 -47 19 -53 53 -6 -34 -19 -47 -53 -53 34 -6 47 -19 53 -53z"/>
      <path d="M772 92 c4 23 13 32 36 36 -23 4 -32 13 -36 36 -4 -23 -13 -32 -36 -36 23 -4 32 -13 36 -36z"/>
    </g>
    <g fill="#ffffff" opacity=".9">
      <path d="M76 298 c7 40 22 55 62 62 -40 7 -55 22 -62 62 -7 -40 -22 -55 -62 -62 40 -7 55 -22 62 -62z"/>
      <path d="M924 720 c6 34 19 47 53 53 -34 6 -47 19 -53 53 -6 -34 -19 -47 -53 -53 34 -6 47 -19 53 -53z"/>
      <path d="M772 92 c4 23 13 32 36 36 -23 4 -32 13 -36 36 -4 -23 -13 -32 -36 -36 23 -4 32 -13 36 -36z"/>
    </g>
    <path d="M-40 696 C180 778 292 476 520 528 C700 570 760 356 1080 390" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 27" opacity=".55"/>
    <circle cx="770" cy="626" r="86" fill="none" stroke="#ffffff" stroke-width="2" opacity=".32"/>
    <circle cx="770" cy="626" r="66" fill="none" stroke="#ffffff" stroke-width="1" opacity=".22"/>
    <ellipse cx="512" cy="438" rx="380" ry="310" fill="url(#bfAura)"/>
    <g transform="translate(167 144) scale(2.3)">{inner}</g>
    <g filter="url(#pillGlow)">
      <rect x="356" y="812" width="312" height="148" rx="74" fill="url(#glass)" stroke="#ffffff" stroke-opacity=".85" stroke-width="3"/>
      <rect x="372" y="828" width="280" height="32" rx="16" fill="#ffffff" opacity=".34"/>
      <text x="512" y="920" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-size="138" font-weight="800" fill="#2f6fc5" letter-spacing="-5">8.0</text>
    </g>
    """


def icon_svg(mark: str) -> str:
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">{mark}</svg>'


def make_splash() -> None:
    inner = mascot_inner()
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1290" height="2796" viewBox="0 0 1290 2796">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stop-color="#f8fdff"/>
          <stop offset=".48" stop-color="#dcf2ff"/>
          <stop offset="1" stop-color="#b6d3ff"/>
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
      <circle cx="190" cy="1160" r="22" fill="none" stroke="#8bc4ff" stroke-width="4" opacity=".45"/>
      <circle cx="1070" cy="1330" r="14" fill="#ffffff" opacity=".65"/>
      <circle cx="176" cy="1540" r="10" fill="#80b7ff" opacity=".45"/>
      <circle cx="1112" cy="1600" r="30" fill="none" stroke="#8bc4ff" stroke-width="4" opacity=".35"/>
      <path d="M-60 2360 C200 2240 420 2480 670 2360 C920 2240 1120 2320 1350 2240 L1350 2800 L-60 2800Z" fill="#9dd0ff" opacity=".32"/>
      <path d="M-60 2470 C200 2380 430 2600 690 2490 C920 2390 1110 2460 1350 2400 L1350 2800 L-60 2800Z" fill="#6e9df0" opacity=".22"/>
      <g transform="translate(187 684) scale(3.05)">{inner}</g>
      <text x="645" y="1860" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="112" font-weight="900" fill="#1d3f6e" letter-spacing="2">雅思神仙</text>
      <text x="645" y="1974" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="46" font-weight="500" fill="#4e82b8">90 天 · 训练 8.0 / 实考 7.5</text>
      <text x="645" y="2608" text-anchor="middle" font-family="PingFang SC, Hiragino Sans GB, sans-serif" font-size="30" fill="#6f9bc3">日常 60–80 分钟，每 15 天一次全真考核</text>
      <path d="M210 226 c8 46 25 63 71 71 -46 8 -63 25 -71 71 -8 -46 -25 -63 -71 -71 46 -8 63 -25 71 -71z" fill="#ffffff" opacity=".45"/>
    </svg>
    """
    src = ASSETS / "splash-source.svg"
    src.write_text(svg, encoding="utf-8")
    run(["rsvg-convert", "-w", "1290", "-h", "2796", str(src), "-o", str(ASSETS / "splash-1290x2796.png")])


def make_desktop() -> None:
    # Reuse the PWA artwork inside a rounded macOS tile; the outer square is
    # transparent so Finder/Dock can render the mac icon cleanly.
    art = icon_art()
    svg = f"""
    <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
      <defs><clipPath id="macClip"><rect x="86" y="86" width="852" height="852" rx="196"/></clipPath></defs>
      <g clip-path="url(#macClip)">
        <g transform="translate(64 64) scale(0.9)">{art}</g>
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
