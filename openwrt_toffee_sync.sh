#!/bin/sh
SUB_TOKEN="eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJodHRwczovL3RvZmZlZWxpdmUuY29tIiwiY291bnRyeSI6IkJEIiwiZF9pZCI6ImRmYjk0MjVlLTE3MWQtNDkxYy1hMTdkLWY5MDQxZmYyZGNiNyIsImV4cCI6MTc5OTg0MzA4MSwiaWF0IjoxNzk1OTU1MDgxLCJpc3MiOiJ0b2ZmZWVsaXZlLmNvbSIsImp0aSI6IjYyODQyZDY3LWQyYTgtNGJlOC1hNGFlLTk2NDEyOTc4ZWI0N18xNzk1OTU1MDgxIiwicHJvdmlkZXIiOiJ0b2ZmZWUiLCJyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIiwic19pZCI6ImIzOTE0ZjRhLWU5YzItNGE2MC05ZTg2LWIyNWMyZmQ5MWYyNCIsInRva2VuIjoiYWNjZXNzIiwidHlwZSI6InN1YnNjcmliZXIifQ.am2w-armZsrfCLVjUfynetHKnuFG8Rej2UHQw8PqjgjXT6kM7lrU3yGR2QVPHeJl7qZ4kZgozCaw9UT4691kdQ"

get_token() {
  curl -s -X POST "https://entitlement-prod.services.toffeelive.com/toffee/BD/DK/web/playback/$1" \
    -H "Origin: https://toffeelive.com" \
    -H "Referer: https://toffeelive.com/" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $SUB_TOKEN" \
    -H "User-Agent: Mozilla/5.0" \
    -d "{}" | sed -n 's/.*edge-cache-token=\([^&"]*\).*/\1/p'
}

SPORT=$(get_token "JS1AqZgBNnOkwJLWlwg-")
LINEAR=$(get_token "ra2x_pQBrjBfS2_RWG9l")

if [ -n "$SPORT" ] || [ -n "$LINEAR" ]; then
  curl -s -X POST "https://toffee-events.shamim-iptv.workers.dev/admin/token" \
    -H "Content-Type: application/json" \
    -d "{\"secret\":\"shamim123\",\"sport_token\":\"$SPORT\",\"linear_token\":\"$LINEAR\"}"
  echo ""
fi
