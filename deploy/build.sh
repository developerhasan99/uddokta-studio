# Builds the site into its own folder, then points `site` at it in one step, so visitors never meet a half-built site.
# TZ=BDT-6 is Bangladesh time (UTC+6) without needing time zone files.
set -e
cd /app
day=$(TZ=BDT-6 date +%F)
out=/app/out/$day
rm -rf "$out"
node_modules/.bin/astro build --outDir "$out"
ln -s "$out" site.next && mv -T site.next site
echo "$day" > built-day
find /app/out -mindepth 1 -maxdepth 1 ! -name "$day" -exec rm -rf {} +
