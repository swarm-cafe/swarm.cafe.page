#!/usr/bin/env bash
# tools/shot.sh <out.png> [width] [height] [query]: a repeatable screenshot of the site at $SITE
B=$(ls -d /nix/store/*-chromium-[0-9]*/bin/chromium | tail -1); P=$(mktemp -d); trap 'rm -rf "$P"' EXIT
timeout 50 "$B" --headless --user-data-dir="$P" --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --enable-logging=stderr --window-size=${2:-1280},${3:-800} --virtual-time-budget=5000 --screenshot="$1" "${SITE:-http://127.0.0.1:8790}/?${4:-t=2}" 2>&1 | grep -E 'CONSOLE|written'
