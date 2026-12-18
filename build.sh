#!/bin/sh
# Rebuild data.js from remnants.json + translation files (<lang>.json)
cd "$(dirname "$0")"
{ printf 'const D='; cat remnants.json; printf ';\nconst L={'; for f in ??.json; do printf '"%s":' "${f%.json}"; cat "$f"; printf ','; done; printf '};\nconst MEDIA='; cat media.json; printf ';\n'; } > data.js
