#!/usr/bin/env bash
#
# Build the distributable The Plus Addons for Elementor (free) plugin zip.
#
#   bash scripts/build.sh
#
# 1. Builds the dashboard bundle from src/ (npm run build -> build/).
# 2. Stages the plugin with .distignore as the exclude list, so src/,
#    design-system/, node_modules/, package*.json, webpack.config.js and
#    scripts/ never reach the zip. Only the compiled build/ ships. Its source
#    must be in the public repository linked in readme.txt (WordPress.org
#    guideline 4), updated for every release.
# 3. Zips it with the top-level folder named after the plugin slug, whatever
#    this checkout is called locally.
# 4. Checks the zip: every shipped PHP file is in it, readme.txt links the
#    public source, no dev files leaked, one plugin header, and the version
#    matches in header, constant and readme.
#
# Output: $OUT, default ~/Desktop/the-plus-addons-for-elementor-page-builder-<version>-<commit>.zip
# Set SKIP_NPM=1 to zip the build/ already in the checkout without rebuilding.
#
set -eu

SLUG=the-plus-addons-for-elementor-page-builder
MAIN=theplus_elementor_addon.php

# Run from the plugin root regardless of where the script is invoked from.
cd "$(dirname "$0")/.."
ROOT="$(pwd)"

COMMIT_HASH=$(git rev-parse --short HEAD 2>/dev/null || echo nogit)

# The version lives in three places; they must agree before anything ships.
V_HEADER=$(sed -n 's/^[ *]*Version: *\([0-9][0-9.]*\).*/\1/p' "$MAIN" | head -1)
V_CONST=$(sed -n "s/.*define( *'L_THEPLUS_VERSION', *'\([^']*\)' *).*/\1/p" "$MAIN" | head -1)
V_README=$(sed -n 's/^Stable tag: *\([0-9][0-9.]*\).*/\1/p' readme.txt | head -1)
if [ -z "$V_HEADER" ] || [ "$V_HEADER" != "$V_CONST" ] || [ "$V_HEADER" != "$V_README" ]; then
    echo "ERROR: version mismatch: header=$V_HEADER L_THEPLUS_VERSION=$V_CONST readme Stable tag=$V_README" >&2
    exit 1
fi
VERSION="$V_HEADER"

OUT="${OUT:-$HOME/Desktop/${SLUG}-${VERSION}-${COMMIT_HASH}.zip}"
rm -f "${OUT:?}"

# Build the dashboard bundle from source.
if [ "${SKIP_NPM:-0}" != "1" ]; then
    [ -d node_modules ] || npm ci --no-audit --no-fund
    npm run build
fi

for required in build/index.js build/index.css build/index.asset.php; do
    if [ ! -s "$required" ]; then
        echo "ERROR: $required is missing or empty; the dashboard build did not run." >&2
        exit 1
    fi
done

# The dashboard source still carrying the old text domain would ship strings
# translate.wordpress.org can never serve.
if grep -rqE "['\"]tpebl['\"]" src 2>/dev/null; then
    echo "ERROR: src/ still uses the old 'tpebl' text domain; use '$SLUG'." >&2
    exit 1
fi

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

# .distignore is the one exclude list, so this build and `wp dist-archive` agree.
# The extra root-anchored excludes are a second fence around the dashboard
# sources in case .distignore is ever trimmed.
rsync -a \
    --exclude-from="$ROOT/.distignore" \
    --exclude '/src' \
    --exclude '/design-system' \
    --exclude '/node_modules' \
    --exclude '/package.json' \
    --exclude '/package-lock.json' \
    --exclude '/webpack.config.js' \
    --exclude '/scripts' \
    "$ROOT/" "$STAGE/$SLUG/"

( cd "$STAGE" && zip -qrX "$OUT" "./$SLUG" )

# Every PHP file the checkout ships must be in the archive. A missing one is a
# packaging bug (an exclude pattern matching too much), and it fatals on activation.
MISSING=$(
    comm -23 \
        <( cd "$ROOT" && find . -name '*.php' \
             -not -path './.git/*' -not -path './node_modules/*' \
             -not -path './src/*' -not -path './design-system/*' \
             -not -path './scripts/*' -not -path './.claude/*' \
             -not -path './reports/*' -not -path './reports-of-automation/*' \
             -not -path './.github/*' \
             | sed 's|^\./||' | sort ) \
        <( unzip -Z1 "$OUT" | sed "s|^\./||; s|^$SLUG/||" | grep '\.php$' | sort )
)
if [ -n "$MISSING" ]; then
    echo "ERROR: these PHP files did not make it into the archive:" >&2
    echo "$MISSING" >&2
    exit 1
fi

# WordPress.org guideline 4: build/ ships without its source, so readme.txt must say where it is.
SOURCE_REPO="https://github.com/posimyth-admin/$SLUG-src"
if ! grep -qF "$SOURCE_REPO" "$STAGE/$SLUG/readme.txt"; then
    echo "ERROR: readme.txt does not link $SOURCE_REPO; build/ would ship without its readable source." >&2
    exit 1
fi

# Dev-only files must not ship.
LEAKED=$(unzip -Z1 "$OUT" | sed 's|^\./||' | grep -E "^$SLUG/(src|design-system|node_modules|scripts|\.git|\.github|\.claude)/|^$SLUG/(package(-lock)?\.json|webpack\.config\.js|\.distignore|\.gitignore|\.phpcs\.xml|AGENTS\.md|CLAUDE\.md)$|\.map$|\.sh$|\.DS_Store$" || true)
if [ -n "$LEAKED" ]; then
    echo "ERROR: dev-only files leaked into the archive:" >&2
    echo "$LEAKED" | head -20 >&2
    exit 1
fi

# Exactly one file may carry a Plugin Name header, at the two depths WordPress scans.
HEADERS=$(
    cd "$STAGE/$SLUG" && for f in ./*.php ./*/*.php; do
        [ -f "$f" ] || continue
        if head -c 8192 "$f" | grep -qiE '^[[:space:]*#@/]*Plugin Name:'; then
            echo "${f#./}"
        fi
    done
)
if [ "$HEADERS" != "$MAIN" ]; then
    echo "ERROR: the archive must contain exactly one plugin header, in $MAIN. Found: ${HEADERS:-<none>}" >&2
    exit 1
fi

echo "built: $OUT"
unzip -l "$OUT" | tail -1
