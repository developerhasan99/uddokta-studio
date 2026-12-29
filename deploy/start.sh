# Blog posts dated today go live only in a build made that day (isPublished in src/blog.ts), so check every ten
# minutes whether the day has changed. A failed build keeps the old site and is tried again.
cd /app
(
  while :; do
    if [ "$(TZ=BDT-6 date +%F)" != "$(cat built-day)" ]; then
      rm -f site.next
      sh deploy/build.sh || echo "Daily build failed; the earlier site stays up"
    fi
    sleep 600
  done
) &
exec caddy run --config deploy/Caddyfile --adapter caddyfile
