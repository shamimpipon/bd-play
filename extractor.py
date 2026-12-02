import json
import os
import subprocess
from datetime import datetime, timezone, timedelta
import urllib.request
import urllib.error

# ============================================================
# কনফিগারেশন - Shamim IPTV (১০০% স্বাধীন সংস্করণ)
# ============================================================
PLAYLIST_NAME = "Shamim IPTV - Toffee Live"
OWNER_NAME = "Shamim IPTV"
TELEGRAM_URL = "https://t.me/shamim_iptv"

JSON_FILE = "bd_playlist.json"
M3U_FILE = "bd_playlist.m3u"
TOKENS_FILE = "toffee_tokens.json"

SUBSCRIBER_ACCESS_TOKEN = "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJodHRwczovL3RvZmZlZWxpdmUuY29tIiwiY291bnRyeSI6IkJEIiwiZF9pZCI6ImRmYjk0MjVlLTE3MWQtNDkxYy1hMTdkLWY5MDQxZmYyZGNiNyIsImV4cCI6MTc5OTg0MzA4MSwiaWF0IjoxNzk1OTU1MDgxLCJpc3MiOiJ0b2ZmZWVsaXZlLmNvbSIsImp0aSI6IjYyODQyZDY3LWQyYTgtNGJlOC1hNGFlLTk2NDEyOTc4ZWI0N18xNzk1OTU1MDgxIiwicHJvdmlkZXIiOiJ0b2ZmZWUiLCJyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIiwic19pZCI6ImIzOTE0ZjRhLWU5YzItNGE2MC05ZTg2LWIyNWMyZmQ5MWYyNCIsInRva2VuIjoiYWNjZXNzIiwidHlwZSI6InN1YnNjcmliZXIifQ.am2w-armZsrfCLVjUfynetHKnuFG8Rej2UHQw8PqjgjXT6kM7lrU3yGR2QVPHeJl7qZ4kZgozCaw9UT4691kdQ"
SPORTS_WORKER_ADMIN_URL = "https://toffee-events.shamim-iptv.workers.dev/admin/token"
ADMIN_SECRET = "shamim123"

def _playback_with_bearer(channel_id, bearer_token, cookie_header=""):
    playback_url = f"https://entitlement-prod.services.toffeelive.com/toffee/BD/DK/web/playback/{channel_id}"
    headers = {
        "Origin": "https://toffeelive.com",
        "Referer": "https://toffeelive.com/",
        "Content-Type": "application/json",
        "Authorization": f"Bearer {bearer_token}",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
    if cookie_header:
        headers["Cookie"] = cookie_header

    try:
        post_req = urllib.request.Request(playback_url, data=b"{}", headers=headers)
        with urllib.request.urlopen(post_req, timeout=15) as pb_res:
            pb_data = json.loads(pb_res.read().decode("utf-8"))
            stream_url = pb_data.get("playbackDetails", {}).get("data", [{}])[0].get("url", "")
            if "edge-cache-token=" in stream_url:
                return stream_url.split("edge-cache-token=")[1].split("&")[0]
    except Exception as e:
        print(f"[-] urllib playback failed for {channel_id}: {e}")

    # curl fallback (TLS fingerprint + full browser headers)
    try:
        cmd = [
            "curl", "-s", "-X", "POST", playback_url,
            "-H", "Origin: https://toffeelive.com",
            "-H", "Referer: https://toffeelive.com/",
            "-H", "Accept: application/json, text/plain, */*",
            "-H", "Accept-Language: en-US,en;q=0.9",
            "-H", "Content-Type: application/json",
            "-H", f"Authorization: Bearer {bearer_token}",
            "-H", "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "-d", "{}"
        ]
        if cookie_header:
            cmd.extend(["-H", f"Cookie: {cookie_header}"])
        out = subprocess.check_output(cmd, timeout=15).decode("utf-8", errors="ignore")
        pb_data = json.loads(out)
        stream_url = pb_data.get("playbackDetails", {}).get("data", [{}])[0].get("url", "")
        if "edge-cache-token=" in stream_url:
            return stream_url.split("edge-cache-token=")[1].split("&")[0]
        print(f"[-] curl playback unexpected JSON for {channel_id}: {out[:160]}")
    except Exception as e:
        print(f"[-] curl playback failed for {channel_id}: {e}")

    return None

def get_token_directly_from_toffee():
    """
    সরাসরি Toffee-র অফিশিয়াল সার্ভার থেকে লাইভ edge-cache-token সংগ্রহ করার ফাংশন
    """
    print("[*] Connecting directly to Toffee official server (Subscriber Engine)...")
    for ch_id in ["ra2x_pQBrjBfS2_RWG9l", "-Xz3PJwBcqxnFHJBDAlE"]:
        tok = _playback_with_bearer(ch_id, SUBSCRIBER_ACCESS_TOKEN)
        if tok:
            print("[✓] SUCCESS! Linear token generated via Subscriber Engine!")
            return tok

    try:
        # ধাপ ২: Toffee ওয়েবসাইট থেকে গেস্ট ডিভাইস কুকি সংগ্রহ (ফলব্যাক)
        home_url = "https://toffeelive.com"
        req = urllib.request.Request(home_url, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        })

        with urllib.request.urlopen(req, timeout=15) as res:
            headers = res.info()
            raw_cookies = headers.get_all('Set-Cookie') or []

        device_token = None
        cookie_parts = []
        for c in raw_cookies:
            first_part = c.split(';')[0]
            cookie_parts.append(first_part)
            if first_part.startswith("device_token="):
                device_token = first_part.replace("device_token=", "").strip()

        if not device_token:
            print("[-] Direct extraction: device_token not found in initial cookies.")
            return None

        tok = _playback_with_bearer("Xi_Ga5oBNnOkwJLWkhKP", device_token, "; ".join(cookie_parts))
        if tok:
            print("[✓] SUCCESS! Linear token generated via guest device_token!")
            return tok

    except Exception as e:
        print(f"[-] Direct extraction error: {e}")

    return None

def get_sport_token_from_toffee():
    for ch_id in ["JS1AqZgBNnOkwJLWlwg-", "HHnAgJkBcqxnFHJBabwO", "MXnGgJkBcqxnFHJBILyR"]:
        tok = _playback_with_bearer(ch_id, SUBSCRIBER_ACCESS_TOKEN)
        if tok:
            print(f"[✓] SUCCESS! Sport token generated ({ch_id})!")
            return tok
    return None

def sync_dynamic_sports(channels):
    """
    টফির অফিসিয়াল লাইভ স্পোর্টস এপিআই চেক করে:
    - বর্তমানে যেসব ম্যাচ চলছে তাদের আসল নাম ও ১:১ লোগো সহ যুক্ত করবে।
    - যে ম্যাচগুলো শেষ হয়ে টফি থেকে মুছে গেছে, সেগুলো স্বয়ংক্রিয়ভাবে মুছে ফেলবে।
    """
    print("[*] Checking Toffee official dynamic sports rail...")
    try:
        rail_url = "https://content-prod.services.toffeelive.com/toffee/BD/DK/web/rail/generic/editorial-dynamic/f660356744ef45e4a4ef61654facaa22"
        req = urllib.request.Request(rail_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as res:
            data = json.loads(res.read().decode('utf-8'))
        
        live_matches = []
        for item in data.get('list', []):
            team = item.get('team_name')
            tags = item.get('tags', [])
            title = item.get('title', '')
            cid = item.get('id', '')
            
            if team or 'SAFF 2026' in tags or 'epl' in tags:
                logo = None
                for img in item.get('images', []):
                    if img.get('ratio') == '1:1':
                        logo = 'https://assets-prod.services.toffeelive.com/' + img.get('path')
                        break
                
                slug = f"saff_live_{cid}"
                if "Live 4" in title: slug = "saff_live_4"
                elif "Live 2" in title: slug = "saff_live_2"
                elif "Live 3" in title: slug = "saff_live_3"
                elif "Live 1" in title: slug = "saff_live_1"
                elif "EPL" in title: slug = "epl_channel_1"
                
                name = f"{title} ({team})" if team else title
                live_matches.append({
                    "channel_id": cid,
                    "channel_name": name,
                    "category": "Sports",
                    "genre": "Sports",
                    "tags": "sports,dynamic_live",
                    "logo_url": logo or "https://assets-prod.services.toffeelive.com/itdbVKEBalKyvLQI94RR/posters/f92c276c-543c-40db-b9f0-a53b86c497a2.png",
                    "is_premium": "Premium",
                    "content_type": "Live_TV",
                    "status": "PUBLISHED",
                    "stream_url": f"https://toffee.shamim-iptv.workers.dev/live/{slug}.m3u8",
                    "stream_format": "HLS",
                    "has_ads": "no",
                    "access_status": "allow",
                    "cookie": "",
                    "is_dynamic": True
                })
        
        # Remove old dynamic match channels
        permanent = [c for c in channels if not c.get('is_dynamic') and not any(k in c.get('channel_id', '') for k in ['saff-live', 'JdjLpq', '9dijmq', 'I4fIpq', 'itdbVKEBalKyvLQI94RR', 'JS1AqZgBNnOkwJLWlwg-'])]
        
        # Find position to insert (in Sports section)
        insert_idx = 0
        for i, c in enumerate(permanent):
            if c.get('category') == 'Sports':
                insert_idx = i
                break
        
        updated_channels = list(permanent)
        updated_channels[insert_idx:insert_idx] = live_matches
        print(f"[✓] Dynamic sports synced: {len(live_matches)} active matches added, expired matches pruned.")
        return updated_channels
    except Exception as e:
        print(f"[-] Dynamic sports sync warning: {e}")
        return channels

def update_playlist():
    if not os.path.exists(JSON_FILE):
        print(f"[!] Error: {JSON_FILE} not found.")
        return

    with open(JSON_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    # লাইভ স্পোর্টস ম্যাচ সিঙ্ক ও মেয়াদোত্তীর্ণ ম্যাচ অটো-রিমুভ
    data["channels"] = sync_dynamic_sports(data.get("channels", []))

    # সরাসরি Toffee সার্ভার থেকে টোকেন সংগ্রহ (Linear + Sport)
    token = get_token_directly_from_toffee()
    sport_token = get_sport_token_from_toffee()

    if token or sport_token:
        tokens_payload = {
            "linear_token": token or "",
            "sport_token": sport_token or "",
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
        with open(TOKENS_FILE, "w", encoding="utf-8") as tf:
            json.dump(tokens_payload, tf, indent=2)
        print(f"[✓] {TOKENS_FILE} updated.")

    if sport_token:
        try:
            push_req = urllib.request.Request(
                SPORTS_WORKER_ADMIN_URL,
                data=json.dumps({"secret": ADMIN_SECRET, "sport_token": sport_token}).encode("utf-8"),
                headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"}
            )
            with urllib.request.urlopen(push_req, timeout=10) as pr:
                print(f"[✓] Pushed fresh sport_token to Cloudflare Worker KV: {pr.status}")
        except Exception as pe:
            print(f"[-] Worker KV push skipped: {pe}")

    if not token:
        print("[!] Warning: Could not generate new token directly. Keeping existing token.")
    else:
        print(f"[+] Applying fresh token to all 75 channels...")

    # বাংলাদেশ সময় (UTC + 6 ঘণ্টা)
    bd_time = datetime.now(timezone(timedelta(hours=6)))
    now_str = bd_time.strftime("%I:%M:%S %p %d-%m-%Y")

    data["playlist_info"] = {
        "name": PLAYLIST_NAME,
        "telegram": TELEGRAM_URL,
        "owner": OWNER_NAME,
        "last_update": now_str
    }

    m3u_lines = [
        "#EXTM3U",
        f"# name: {PLAYLIST_NAME}",
        f"# telegram: {TELEGRAM_URL}",
        f"# owner: {OWNER_NAME}",
        f"# last_update: {now_str}",
        ""
    ]

    active_count = 0
    for ch in data.get("channels", []):
        old_url = ch.get("stream_url", "")
        if not old_url or old_url == "N/A":
            continue

        base_url = old_url.split("?")[0]
        if "toffee.shamim-iptv.workers.dev" in old_url:
            updated_stream_url = base_url
        elif token:
            updated_stream_url = f"{base_url}?edge-cache-token={token}"
            ch["stream_url"] = updated_stream_url
        else:
            updated_stream_url = old_url

        ch_id = ch.get("channel_id", "")
        ch_name = ch.get("channel_name", "")
        logo = ch.get("logo_url", "")
        category = ch.get("category", "General")

        m3u_lines.append(f'#EXTINF:-1 tvg-id="{ch_id}" tvg-name="{ch_name}" tvg-logo="{logo}" group-title="{category}",{ch_name}')
        m3u_lines.append(updated_stream_url)
        m3u_lines.append("")
        active_count += 1

    # JSON ফাইল সেভ
    for jf in [JSON_FILE, "toffee_playlist.json"]:
        if os.path.exists(jf) or jf == JSON_FILE:
            with open(jf, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=4, ensure_ascii=False)
            print(f"[✓] {jf} updated successfully.")

    # M3U ফাইল সেভ
    for mf in [M3U_FILE, "toffee_playlist.m3u"]:
        if os.path.exists(mf) or mf == M3U_FILE:
            with open(mf, "w", encoding="utf-8") as f:
                f.write("\n".join(m3u_lines))
            print(f"[✓] {mf} generated successfully with {active_count} active channels.")

if __name__ == "__main__":
    update_playlist()
