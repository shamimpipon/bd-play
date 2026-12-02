/**
 * =========================================================================
 * SHAMIM IPTV - TOFFEE PURE LIVE SPORTS & EVENTS WORKER (১০০% অটো-রিনিউয়াল)
 * =========================================================================
 * 
 * বৈশিষ্ট্যসমূহ:
 * ১. কোনো স্থায়ী সাধারণ চ্যানেল নেই (Zero Permanent Channels)।
 * ২. টফিতে শুধুমাত্র যখন কোনো লাইভ টুর্নামেন্ট বা ম্যাচ আসবে (EPL, SAFF, Asia Cup, UEFA, FIFA, ক্রিকেট)
 *    শুধুমাত্র সেই ম্যাচগুলোই এই প্লেলিস্টে থাকবে।
 * ৩. খেলা শেষ হওয়ার সাথে সাথে নিজে থেকেই প্লেলিস্ট থেকে মুছে যাবে।
 * ৪. খেলা শুরুর আগে শিডিউল সময় দেখাবে (যেমন: [রাত ২৩:৩০ টা] Ipswich Town v Aston Villa)।
 * ৫. খেলা চলাকালীন সরাসরি [LIVE NOW] ট্যাগ যুক্ত থাকবে।
 * ৬. প্রতিটি লাইভ ম্যাচের অফিশিয়াল ১:১ গোল লোগো ব্যাজ থাকবে।
 * ৭. ১০০% স্বয়ংক্রিয় ১ মাসের লাইভ টোকেন রিফ্রেশার (Subscriber Auto-Token Engine):
 *    - আপনার পেইড সাবস্ক্রিপশন সেশন ব্যবহার করে ওয়ার্কার নিজে নিজেই প্রতি ৪৫ মিনিটে
 *      টফি অফিসিয়াল সার্ভার থেকে ফ্রেশ লাইভ এজ-টোকেন জেনারেট করবে।
 *    - পরবর্তী ৪৫ দিন কোনো ম্যানুয়াল কপি-পেস্টের প্রয়োজন নেই!
 */

const CONFIG = {
  PLAYLIST_NAME: "Shamim IPTV - Pure Live Events",
  OWNER_NAME: "Shamim IPTV",
  TELEGRAM_URL: "https://t.me/shamim_iptv",
  ADMIN_SECRET: "shamim123",

  // টফির অফিশিয়াল রিয়েল-টাইম এপিআই
  TOFFEE_RAIL_API: "https://content-prod.services.toffeelive.com/toffee/BD/DK/web/rail/generic/editorial-dynamic/f660356744ef45e4a4ef61654facaa22",
  TOFFEE_LIVE_RAIL_API: "https://content-prod.services.toffeelive.com/toffee/BD/DK/web/rail/generic/editorial-dynamic/d2537cb18ad54746a5b6f3a7d42cf38f",

  // Toffee Official CDNs
  CDN_SPORT_URL: "https://prod-cdn01-live.toffeelive.com/live",
  CDN_BASE_URL: "https://prod-linear-media.toffeelive.com/cdn/live",

  // আপনার অফিশিয়াল পেইড সাবস্ক্রিপশন টোকেন (মেয়াদ: ১৩ জানুয়ারি ২০২৭ পর্যন্ত বৈধ)
  SUBSCRIBER_ACCESS_TOKEN: "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJodHRwczovL3RvZmZlZWxpdmUuY29tIiwiY291bnRyeSI6IkJEIiwiZF9pZCI6ImRmYjk0MjVlLTE3MWQtNDkxYy1hMTdkLWY5MDQxZmYyZGNiNyIsImV4cCI6MTc5OTg0MzA4MSwiaWF0IjoxNzk1OTU1MDgxLCJpc3MiOiJ0b2ZmZWVsaXZlLmNvbSIsImp0aSI6IjYyODQyZDY3LWQyYTgtNGJlOC1hNGFlLTk2NDEyOTc4ZWI0N18xNzk1OTU1MDgxIiwicHJvdmlkZXIiOiJ0b2ZmZWUiLCJyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIiwic19pZCI6ImIzOTE0ZjRhLWU5YzItNGE2MC05ZTg2LWIyNWMyZmQ5MWYyNCIsInRva2VuIjoiYWNjZXNzIiwidHlwZSI6InN1YnNjcmliZXIifQ.am2w-armZsrfCLVjUfynetHKnuFG8Rej2UHQw8PqjgjXT6kM7lrU3yGR2QVPHeJl7qZ4kZgozCaw9UT4691kdQ",

  // সক্রিয় ব্যাকআপ স্পোর্টস টোকেন
  FALLBACK_SPORT_TOKEN: "Expires=1796218084~Starts=1796210884~URLPrefix=aHR0cHM6Ly9wcm9kLWNkbjAxLWxpdmUudG9mZmVlbGl2ZS5jb20~Data=eyJzdWJzY3JpYmVyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIn0~Signature=EbsQ8RkNcbixkRUsSd6_74z3MD8A9uR6NqrviSskd9nsO9N-jQONdYnQ5-lhKRahKATNgzvAVrh4d7jaL_EDCQ",

  // স্থায়ী সব চ্যানেলের ব্ল্যাকলিস্ট (কোনো সাধারণ বা স্থায়ী স্পোর্টস চ্যানেল রাখা হবে না)
  BLACKLIST: [
    "sony", "eurosport", "awsn", "cricket", "somoy", "zee", "ntv", "atn",
    "channel i", "b4u", "ekattor", "jamuna", "independent", "dbc", "nagorik",
    "r tv", "channel 24", "boishakhi", "desh", "asian", "bijoy", "banglatv",
    "ananda", "gaan", "sangeet", "music", "recap", "hum"
  ]
};

// ইন-মেমোরি ক্যাশ ভেরিয়েবল
let cachedDynamicSports = null;
let lastDynamicSportsFetch = 0;
let cachedSubscriberEdgeToken = null;
let lastSubscriberEdgeTokenFetch = 0;
let lastTokenRefreshDebug = "init";

/**
 * টোকেনের মেয়াদ (Expires) যাচাই করার হেল্পার
 */
function isTokenValid(token, minBufferSec = 120) {
  if (!token || token.length < 30) return false;
  const m = token.match(/Expires=(\d+)/);
  if (!m) return true;
  const exp = parseInt(m[1], 10);
  return exp > Math.floor(Date.now() / 1000) + minBufferSec;
}

/**
 * আপনার পেইড সাবস্ক্রিপশন সেশন ব্যবহার করে টফির অফিসিয়াল প্লেব্যাক এপিআই থেকে
 * স্বয়ংক্রিয়ভাবে ১০০% জেনুইন লাইভ স্পোর্টস এজ-টোকেন সংগ্রহ ও রিফ্রেশ
 */
async function getAutoRefreshedSportToken(env) {
  const now = Date.now();
  // ৪৫ মিনিটের ইন-মেমোরি ক্যাশ (টোকেন মেয়াদ শেষ হওয়ার আগেই রিফ্রেশ হবে)
  if (cachedSubscriberEdgeToken && isTokenValid(cachedSubscriberEdgeToken) && (now - lastSubscriberEdgeTokenFetch < 45 * 60 * 1000)) {
    return cachedSubscriberEdgeToken;
  }

  // ১. শেয়ার্ড KV-তে বৈধ টোকেন থাকলে (রাউটার / পিসি থেকে পুশ করা) সাথে সাথে ব্যবহার
  if (env && env.SPORT_TOKEN && isTokenValid(env.SPORT_TOKEN)) {
    return env.SPORT_TOKEN;
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvSport = await env.TOFFEE_KV.get("SPORT_TOKEN");
      if (isTokenValid(kvSport)) {
        cachedSubscriberEdgeToken = kvSport;
        lastSubscriberEdgeTokenFetch = now;
        lastTokenRefreshDebug = "OK (KV / Router)";
        return kvSport;
      }
    } catch (e) {}
  }

  // সব সম্ভাব্য সাবস্ক্রাইবার কি সংগ্রহ (env -> KV -> ডিফল্ট কনফিগ)
  const subCandidates = [];
  if (env && env.SUBSCRIBER_TOKEN && env.SUBSCRIBER_TOKEN.length > 30) {
    subCandidates.push(env.SUBSCRIBER_TOKEN);
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvSub = await env.TOFFEE_KV.get("SUBSCRIBER_TOKEN");
      if (kvSub && kvSub.length > 30 && !subCandidates.includes(kvSub)) {
        subCandidates.push(kvSub);
      }
    } catch (e) {}
  }
  if (CONFIG.SUBSCRIBER_ACCESS_TOKEN && !subCandidates.includes(CONFIG.SUBSCRIBER_ACCESS_TOKEN)) {
    subCandidates.push(CONFIG.SUBSCRIBER_ACCESS_TOKEN);
  }

  const probeIds = ["JS1AqZgBNnOkwJLWlwg-", "HHnAgJkBcqxnFHJBabwO", "MXnGgJkBcqxnFHJBILyR", "LnlKhJkBcqxnFHJBU8GM"];
  const errors = [];

  for (const subToken of subCandidates) {
    for (const pid of probeIds) {
      try {
        const pbRes = await fetch(`https://entitlement-prod.services.toffeelive.com/toffee/BD/DK/web/playback/${pid}`, {
          method: "POST",
          headers: {
            "Origin": "https://toffeelive.com",
            "Referer": "https://toffeelive.com/",
            "Content-Type": "application/json",
            "Authorization": `Bearer ${subToken}`,
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
          },
          body: "{}"
        });

        if (pbRes.ok) {
          const pbData = await pbRes.json();
          const streamUrl = pbData?.playbackDetails?.data?.[0]?.url || "";
          if (streamUrl.includes("edge-cache-token=")) {
            const token = streamUrl.split("edge-cache-token=")[1].split("&")[0];
            cachedSubscriberEdgeToken = token;
            lastSubscriberEdgeTokenFetch = now;
            lastTokenRefreshDebug = `OK (${pid})`;
            if (env && env.TOFFEE_KV) {
              env.TOFFEE_KV.put("SPORT_TOKEN", token, { expirationTtl: 5400 }).catch(() => {});
            }
            return token;
          }
          errors.push(`${pid}:no_url`);
        } else {
          errors.push(`${pid}:HTTP_${pbRes.status}`);
        }
      } catch (errOne) {
        errors.push(`${pid}:${errOne.message}`);
      }
    }
  }

  lastTokenRefreshDebug = `FAILED (${errors.slice(0, 4).join(", ")})`;

  if (env && env.SPORT_TOKEN && isTokenValid(env.SPORT_TOKEN)) {
    return env.SPORT_TOKEN;
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvSport = await env.TOFFEE_KV.get("SPORT_TOKEN");
      if (isTokenValid(kvSport)) return kvSport;
    } catch (e) {}
  }

  // গিটহাব টোকেন ব্রিজ ব্যাকআপ (যদি ক্লাউডফ্লেয়ার IP ব্লক থাকে)
  try {
    const ghRes = await fetch(`https://raw.githubusercontent.com/shamimpipon/bd-play/main/toffee_tokens.json?t=${Math.floor(now / 60000)}`, {
      headers: { "User-Agent": "Mozilla/5.0" },
      cf: { cacheTtl: 60 }
    });
    if (ghRes.ok) {
      const ghData = await ghRes.json();
      if (isTokenValid(ghData.sport_token)) {
        cachedSubscriberEdgeToken = ghData.sport_token;
        lastSubscriberEdgeTokenFetch = now;
        lastTokenRefreshDebug = "OK (GitHub Bridge)";
        return ghData.sport_token;
      }
    }
  } catch (e) {}

  if (isTokenValid(cachedSubscriberEdgeToken, 0)) {
    return cachedSubscriberEdgeToken;
  }
  return CONFIG.FALLBACK_SPORT_TOKEN;
}

/**
 * শুধুমাত্র ডায়নামিক লাইভ টুর্নামেন্ট ও চলমান ম্যাচ ফিল্টার করা
 */
async function getLiveDynamicMatches(env) {
  const now = Date.now();
  if (cachedDynamicSports && (now - lastDynamicSportsFetch < 60 * 1000)) {
    return cachedDynamicSports;
  }

  const matches = [];
  const seenIds = new Set();
  const railIds = new Set([
    "032cc9194378b850b2fec39c6386fd1f", // Live TV (টফি অফিশিয়াল লাইভ টিভি রেইল)
    "563e520a5393759bdcaaa960e792e2ef", // EPL Matches
    "f660356744ef45e4a4ef61654facaa22"  // Sports Live
  ]);

  // টফি ওয়েবসাইট থেকে সরাসরি রিয়েল-টাইমে সচল সবকটি রেইল আইডি রিড করা (১০০% ওয়েবসাইট মিরর)
  try {
    const pages = ["https://toffeelive.com/", "https://toffeelive.com/en/sports"];
    await Promise.allSettled(pages.map(async p => {
      try {
        const pRes = await fetch(p, {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
          cf: { cacheTtl: 60 }
        });
        if (pRes.ok) {
          const html = await pRes.text();
          const railMatches = html.matchAll(/rail\/generic\/editorial-dynamic\/([a-f0-9]{32})/g);
          for (const m of railMatches) {
            if (m[1]) railIds.add(m[1]);
          }
        }
      } catch (e) {}
    }));
  } catch (e) {}

  const railFetches = Array.from(railIds).map(async rid => {
    const url = `https://content-prod.services.toffeelive.com/toffee/BD/DK/web/rail/generic/editorial-dynamic/${rid}`;
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Origin": "https://toffeelive.com",
          "Referer": "https://toffeelive.com/"
        },
        cf: { cacheTtl: 60 }
      });

      if (!res.ok) return [];

      let text = await res.text();
      text = text.replace(/^\ufeff/, "");
      const data = JSON.parse(text);
      return data.list || (data.data && data.data.items) || [];
    } catch (e) {
      return [];
    }
  });

  const railResults = await Promise.allSettled(railFetches);

  for (const r of railResults) {
    if (r.status !== "fulfilled") continue;
    for (const item of r.value) {
      const title = (item.title || "").trim();
      const team = (item.team_name || "").trim();
      const tags = (item.tags || []).map(t => String(t).toLowerCase());
      const cid = item.id || "";
      const titleLower = title.toLowerCase();

      if (!cid || seenIds.has(cid)) continue;

      // ব্যানার, থাম্বনেইল, ওয়াচ পার্টি বা হাইলাইট বাদ (শুধুমাত্র আসল চ্যানেল রাখা)
      if (titleLower.includes("banner") || titleLower.includes("thumbnail") || titleLower.includes("watch party") || titleLower.includes("highlight") || titleLower.includes("recap")) {
        continue;
      }

      // শুধুমাত্র আসল লাইভ টিভি চ্যানেল ফিল্টার (মুভি, ড্রামা, ভড বাদ)
      if (item.v_type && item.v_type !== "channels" && item.subType !== "Live_TV") {
        continue;
      }

      // ১. স্থায়ী সাধারণ চ্যানেল ব্ল্যাকলিস্ট (Somoy, NTV, Zee, Sony ইত্যাদি বাদ)
      if (CONFIG.BLACKLIST.some(b => titleLower.includes(b))) continue;

      // ২. শুধুমাত্র টফি ওয়েবসাইটে থাকা আসল ম্যাচ বা টুর্নামেন্ট চ্যানেল
      const isMatchChannel = Boolean(
        team ||
        item.targetEventTime ||
        titleLower.includes("epl") ||
        titleLower.includes("saff") ||
        titleLower.includes("bfl") ||
        titleLower.includes("live 1") ||
        titleLower.includes("live 2") ||
        titleLower.includes("live 3") ||
        titleLower.includes("live 4") ||
        titleLower.includes("live 5") ||
        titleLower.includes(" vs ") ||
        titleLower.includes(" v ")
      );

      if (!isMatchChannel) continue;

      // ৩. রিয়েল-টাইম লাইভ ও আপকামিং স্ট্যাটাস
      let matchStatus = "LIVE NOW";
      let timingLabel = "";

      if (item.targetEventTime) {
        const startTime = new Date(item.targetEventTime).getTime();
        let endTime = item.targetEventEndTime ? new Date(item.targetEventEndTime).getTime() : 0;
        if (endTime <= startTime) {
          endTime = startTime + 150 * 60 * 1000;
        }

        if (now >= startTime && now <= endTime + 30 * 60 * 1000) {
          matchStatus = "LIVE NOW";
          timingLabel = "🔴 [LIVE NOW]";
        } else if (now < startTime) {
          const diffMs = startTime - now;
          const diffSecs = Math.floor(diffMs / 1000);
          const hours = Math.floor(diffSecs / 3600);
          const mins = Math.floor((diffSecs % 3600) / 60);

          const startDt = new Date(startTime);
          const bdHours = (startDt.getUTCHours() + 6) % 24;
          const bdMins = startDt.getUTCMinutes().toString().padStart(2, "0");
          const timeStr = `${bdHours}:${bdMins}`;

          matchStatus = "UPCOMING";
          if (hours > 0) {
            const hStr = hours.toString().padStart(2, "0");
            const mStr = mins.toString().padStart(2, "0");
            timingLabel = `[⏳ ${hStr}h ${mStr}m | রাত ${timeStr}]`;
          } else if (mins > 0) {
            timingLabel = `[⏳ ${mins}m বাকি | রাত ${timeStr}]`;
          } else {
            timingLabel = `[⏳ শুরু হচ্ছে | রাত ${timeStr}]`;
          }
        } else {
          // টফি ওয়েবসাইটে এখনো সামনে প্রদর্শন করা হচ্ছে এমন চ্যানেল
          matchStatus = "ON-AIR";
          timingLabel = "[📺 ON-AIR]";
        }
      } else {
        matchStatus = "LIVE NOW";
        timingLabel = "🔴 [LIVE NOW]";
      }

      // ৪. অফিসিয়াল ১:১ গোল লোগো সংগ্রহ (ম্যাচ ব্যাজ)
      let logo = null;
      for (const img of (item.images || [])) {
        if (img.ratio === "1:1" && img.path) {
          logo = `https://assets-prod.services.toffeelive.com/${img.path}`;
          break;
        }
      }
      if (!logo && item.images && item.images.length > 0) {
        logo = `https://assets-prod.services.toffeelive.com/${item.images[0].path}`;
      }

      let streamId = cid;
      let slug = `event_${cid}`;
      let chType = "epl";

      const numMatch = title.match(/\d+/);
      const chNum = numMatch ? numMatch[0] : "1";

      if (titleLower.includes("epl") || tags.includes("epl")) {
        streamId = `EPL-26-27-CH-${chNum}`;
        slug = `epl_channel_${chNum}`;
        chType = "epl";
      } else if (titleLower.includes("fc") || titleLower.includes("bfl") || titleLower.includes("bffl") || tags.includes("bfl") || tags.includes("fc")) {
        streamId = `BFFL-${chNum}`;
        slug = `bffl_live_${chNum}`;
        chType = "bffl_live";
      } else if (titleLower.includes("saff") || tags.includes("saff")) {
        streamId = `SAFF-2026-${chNum}`;
        slug = `saff_live_${chNum}`;
        chType = "saff_live";
      } else if (title.includes("Live")) {
        streamId = `BFFL-${chNum}`;
        slug = `live_${chNum}`;
        chType = "live";
      } else if (item.slug && item.slug.length > 2) {
        slug = item.slug;
      }

      const teamDisplayName = team ? `${team} (${title})` : title;
      const formattedName = timingLabel ? `${timingLabel} ${teamDisplayName}` : teamDisplayName;

      seenIds.add(cid);
      matches.push({
        id: cid,
        name: formattedName,
        title: title,
        team_name: team,
        status: matchStatus,
        slug: slug,
        stream_id: streamId,
        category: "Live Matches",
        logo: logo || "https://assets-prod.services.toffeelive.com/toffee/images/230f45cf-22a3-4f5b-b923-a7b28e41a5da.jpeg",
        type: chType,
        is_premium: item.is_premium || false,
        event_start: item.targetEventTime || null,
        event_end: item.targetEventEndTime || null
      });
    }
  }

  // সাজানো: LIVE NOW আগে, তারপর UPCOMING, তারপর ON-AIR
  matches.sort((a, b) => {
    const order = { "LIVE NOW": 1, "UPCOMING": 2, "ON-AIR": 3 };
    return (order[a.status] || 99) - (order[b.status] || 99);
  });

  cachedDynamicSports = matches;
  lastDynamicSportsFetch = now;
  return matches;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const origin = url.origin;

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // ১. M3U প্লেলিস্ট রুট (/sports.m3u, /playlist.m3u)
    if (path === "/sports.m3u" || path === "/playlist.m3u" || path === "/live.m3u" || path === "/sports.txt") {
      const sportToken = await getAutoRefreshedSportToken(env);
      const liveMatches = await getLiveDynamicMatches(env);
      const tokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);

      let m3u = "#EXTM3U\n";
      m3u += `# name: ${CONFIG.PLAYLIST_NAME}\n`;
      m3u += `# owner: ${CONFIG.OWNER_NAME}\n`;
      m3u += `# telegram: ${CONFIG.TELEGRAM_URL}\n`;
      m3u += `# generated_at: ${new Date().toISOString()}\n`;
      m3u += `# note: ১০০% সরাসরি টফি অফিশিয়াল সিডিএন লাইভ স্ট্রিম (জিরো বাফারিং)\n\n`;

      if (liveMatches.length === 0) {
        m3u += `#EXTINF:-1 tvg-id="no_event" tvg-name="No Live Match Right Now" group-title="Live Events",বর্তমানে কোনো লাইভ খেলা সম্প্রচার হচ্ছে না\n`;
        m3u += `${origin}/\n\n`;
      } else {
        for (const match of liveMatches) {
          const streamId = match.stream_id || match.slug;
          // সরাসরি অফিশিয়াল টফি সিডিএন লাইভ লিংক (কোনো ওয়ার্কার মিডলম্যান বা প্রক্সি ছাড়া)
          const directToffeeUrl = `${CONFIG.CDN_SPORT_URL}/${streamId}/index.m3u8?${tokenParam}`;

          m3u += `#EXTINF:-1 tvg-id="${match.id}" tvg-name="${match.name}" tvg-logo="${match.logo}" group-title="${match.category}",${match.name}\n`;
          m3u += `#EXTVLCOPT:http-user-agent=Mozilla/5.0\n`;
          m3u += `#EXTVLCOPT:http-referrer=https://toffeelive.com/\n`;
          m3u += `${directToffeeUrl}\n\n`;
        }
      }

      return new Response(m3u, {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/plain; charset=utf-8",
          "Content-Disposition": 'inline; filename="sports.m3u"',
          "Cache-Control": "public, max-age=60"
        }
      });
    }

    // ২. JSON ডাটা রুট (/sports.json, /playlist.json)
    if (path === "/sports.json" || path === "/playlist.json") {
      const sportToken = await getAutoRefreshedSportToken(env);
      const liveMatches = await getLiveDynamicMatches(env);
      const tokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);

      return new Response(JSON.stringify({
        hub_info: {
          name: CONFIG.PLAYLIST_NAME,
          owner: CONFIG.OWNER_NAME,
          telegram: CONFIG.TELEGRAM_URL,
          live_matches_count: liveMatches.length,
          zero_permanent_channels: true,
          auto_renew_status: "Active (Subscriber Engine Enabled)",
          token_debug: lastTokenRefreshDebug,
          last_update: new Date().toISOString()
        },
        matches: liveMatches.map(m => ({
          ...m,
          stream_url: `${origin}/live/${m.slug}.m3u8`,
          direct_cdn_url: `${CONFIG.CDN_SPORT_URL}/${m.stream_id || m.slug}/index.m3u8?${tokenParam}`
        }))
      }, null, 2), {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=60"
        }
      });
    }

    // ৩. ওয়েব প্লেয়ার ও ব্রাউজার CORS লাইভ স্ট্রিম হ্যান্ডলার (/stream/*)
    if (path.startsWith("/stream/")) {
      const rest = path.replace("/stream/", "");
      const sportToken = await getAutoRefreshedSportToken(env);
      const tokenParam = (sportToken.startsWith("edge-cache-token=") || sportToken.startsWith("hdntl="))
        ? sportToken
        : `edge-cache-token=${sportToken}`;

      let targetUrl = `${CONFIG.CDN_SPORT_URL}/${rest}`;
      if (url.search) {
        targetUrl += url.search;
      } else {
        targetUrl += (targetUrl.includes("?") ? "&" : "?") + tokenParam;
      }

      try {
        const cdnRes = await fetch(targetUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Referer": "https://toffeelive.com/",
            "Origin": "https://toffeelive.com"
          }
        });

        if (!cdnRes.ok) {
          return new Response(`CDN Stream Error: ${cdnRes.status}`, { status: cdnRes.status, headers: corsHeaders });
        }

        const contentType = cdnRes.headers.get("content-type") || "";

        if (path.endsWith(".m3u8") || contentType.includes("mpegurl")) {
          const rawText = await cdnRes.text();
          const lastSlash = rest.lastIndexOf("/");
          const basePrefix = lastSlash !== -1 ? "/stream/" + rest.substring(0, lastSlash + 1) : "/stream/";

          const rewritten = rawText.split("\n").map(line => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith("#")) return line;
            if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
              return "/stream/" + trimmed.replace(CONFIG.CDN_SPORT_URL + "/", "");
            }
            return `${basePrefix}${trimmed}`;
          }).join("\n");

          return new Response(rewritten, {
            status: 200,
            headers: {
              ...corsHeaders,
              "Content-Type": "application/vnd.apple.mpegurl",
              "Cache-Control": "no-cache, no-store, must-revalidate"
            }
          });
        }

        return new Response(cdnRes.body, {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "video/mp2t",
            "Cache-Control": "public, max-age=3600"
          }
        });
      } catch (err) {
        return new Response("Stream proxy error: " + err.message, { status: 502, headers: corsHeaders });
      }
    }

    // ৩.১ শর্ট লাইভ রুট (/live/:slug.m3u8)
    if (path.startsWith("/live/") && path.endsWith(".m3u8")) {
      const slug = path.replace("/live/", "").replace(".m3u8", "");
      const liveMatches = await getLiveDynamicMatches(env);
      const match = liveMatches.find(c => c.slug === slug || c.id === slug || (c.stream_id && c.stream_id.toLowerCase() === slug.toLowerCase()));

      if (!match) {
        return new Response("লাইভ ম্যাচ পাওয়া যায়নি অথবা খেলা ইতিমধ্যে শেষ হয়ে গেছে।", {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "text/plain; charset=utf-8" }
        });
      }

      const streamId = match.stream_id || match.slug;
      return Response.redirect(`${origin}/stream/${streamId}/index.m3u8`, 302);
    }

    // ৪. অ্যাডমিন টোকেন আপডেট রুট (/admin/token)
    if (path === "/admin/token") {
      let secret = url.searchParams.get("secret");
      let newSubscriberToken = url.searchParams.get("set_subscriber") || url.searchParams.get("subscriber_token");
      let newSportToken = url.searchParams.get("set_sport") || url.searchParams.get("sport_token");
      let newLinearToken = url.searchParams.get("set_linear") || url.searchParams.get("linear_token") || url.searchParams.get("active_token");

      if (request.method === "POST") {
        try {
          const body = await request.json();
          if (body.secret) secret = body.secret;
          if (body.set_subscriber || body.subscriber_token) newSubscriberToken = body.set_subscriber || body.subscriber_token;
          if (body.set_sport || body.sport_token) newSportToken = body.set_sport || body.sport_token;
          if (body.set_linear || body.linear_token || body.active_token) newLinearToken = body.set_linear || body.linear_token || body.active_token;
        } catch (e) {}
      }

      if (secret !== CONFIG.ADMIN_SECRET) {
        return new Response(JSON.stringify({ error: "অননুমোদিত অ্যাক্সেস (Invalid secret)" }), {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
        });
      }

      if (newSubscriberToken && env && env.TOFFEE_KV) {
        await env.TOFFEE_KV.put("SUBSCRIBER_TOKEN", newSubscriberToken);
      }
      if (newSportToken && env && env.TOFFEE_KV) {
        await env.TOFFEE_KV.put("SPORT_TOKEN", newSportToken, { expirationTtl: 7200 });
        cachedSubscriberEdgeToken = newSportToken;
        lastSubscriberEdgeTokenFetch = Date.now();
        lastTokenRefreshDebug = "OK (KV / Router)";
      }
      if (newLinearToken && env && env.TOFFEE_KV) {
        await env.TOFFEE_KV.put("ACTIVE_TOKEN", newLinearToken, { expirationTtl: 3600 });
      }

      const activeToken = await getAutoRefreshedSportToken(env);

      return new Response(JSON.stringify({
        success: true,
        subscriber_engine: "Active",
        token_debug: lastTokenRefreshDebug,
        current_live_sport_token_preview: activeToken ? activeToken.substring(0, 35) + "..." : "none"
      }, null, 2), {
        headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
      });
    }

    // ৫. ওয়েব ড্যাশবোর্ড (Home / Dashboard UI)
    const liveMatches = await getLiveDynamicMatches(env);
    const sportToken = await getAutoRefreshedSportToken(env);
    const tokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);

    const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shamim IPTV - Pure Live Events</title>
  <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
  <style>
    :root {
      --bg: #090d16;
      --card-bg: #111827;
      --accent: #e11d48;
      --accent-hover: #be123c;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --border: #1e293b;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    header {
      background: #0f172a;
      border-bottom: 1px solid var(--border);
      padding: 1.25rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .brand { display: flex; align-items: center; gap: 0.75rem; }
    .brand-icon {
      font-size: 1.75rem;
      background: linear-gradient(135deg, #e11d48, #f43f5e);
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
    }
    .brand h1 { font-size: 1.35rem; font-weight: 700; color: #fff; }
    .brand p { font-size: 0.8rem; color: var(--text-muted); }
    .header-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.1rem;
      font-size: 0.85rem;
      font-weight: 600;
      border-radius: 8px;
      text-decoration: none;
      cursor: pointer;
      border: none;
      transition: all 0.2s;
    }
    .btn-primary { background: var(--accent); color: white; }
    .btn-primary:hover { background: var(--accent-hover); transform: translateY(-1px); }
    .btn-secondary { background: #1e293b; color: #f8fafc; border: 1px solid #334155; }
    .btn-secondary:hover { background: #334155; }
    .container { max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; flex: 1; width: 100%; }
    .hero-banner {
      background: linear-gradient(135deg, #1e1b4b 0%, #31102b 50%, #1e293b 100%);
      border: 1px solid #3730a3;
      border-radius: 16px;
      padding: 1.75rem;
      margin-bottom: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .hero-text h2 { font-size: 1.4rem; margin-bottom: 0.5rem; color: #fdf2f8; }
    .hero-text p { font-size: 0.88rem; color: #cbd5e1; max-width: 650px; line-height: 1.5; }
    .pulse-dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      background: #22c55e;
      border-radius: 50%;
      margin-right: 6px;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
      70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }
    .matches-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .match-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
    }
    .match-card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }
    .badge-status {
      position: absolute;
      top: 12px;
      right: 12px;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 12px;
    }
    .status-live { background: #831843; color: #f43f5e; border: 1px solid #be123c; }
    .status-upcoming { background: #1e3a8a; color: #60a5fa; border: 1px solid #2563eb; }
    .match-logo {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      object-fit: cover;
      background: #1e293b;
      border: 3px solid #334155;
      margin: 0.75rem 0;
    }
    .match-title { font-size: 0.95rem; font-weight: 700; margin-bottom: 0.35rem; color: #f8fafc; }
    .match-team { font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem; }
    .match-actions { display: flex; gap: 0.5rem; width: 100%; margin-top: auto; }
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      background: var(--card-bg);
      border: 1px dashed #334155;
      border-radius: 16px;
    }
    footer {
      border-top: 1px solid var(--border);
      padding: 1.5rem;
      text-align: center;
      font-size: 0.85rem;
      color: var(--text-muted);
      background: #0b0f19;
    }
    .modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.85);
      z-index: 1000;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .modal-box {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 16px;
      max-width: 850px;
      width: 100%;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7);
    }
    .modal-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1.25rem;
      background: #1e293b;
      border-bottom: 1px solid #334155;
    }
    .modal-close {
      background: #ef4444;
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .video-wrap { position: relative; width: 100%; padding-top: 56.25%; background: #000; }
    .video-wrap video { position: absolute; top:0; left:0; width: 100%; height: 100%; }
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #10b981;
      color: white;
      padding: 0.75rem 1.25rem;
      border-radius: 8px;
      font-weight: 600;
      display: none;
      z-index: 100;
    }
  </style>
  <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
</head>
<body>
  <header>
    <div class="brand">
      <div class="brand-icon">⚽</div>
      <div>
        <h1>Shamim IPTV - Live Events Hub</h1>
        <p>১০০% খাঁটি লাইভ ইভেন্ট প্লেলিস্ট (অটো-রিফ্রেশ ইঞ্জিন সক্রিয়)</p>
      </div>
    </div>
    <div class="header-actions">
      <button class="btn btn-primary" onclick="copyPlaylist()">📋 কপি প্লেলিস্ট</button>
      <a href="/sports.m3u" class="btn btn-secondary" target="_blank">📥 M3U ডাউনলোড</a>
      <a href="/sports.json" class="btn btn-secondary" target="_blank">⚡ JSON API</a>
    </div>
  </header>

  <main class="container">
    <div class="hero-banner">
      <div class="hero-text">
        <h2><span class="pulse-dot"></span>বর্তমান লাইভ টুর্নামেন্ট ও শিডিউল ম্যাচ</h2>
        <p>
          এখানে কোনো স্থায়ী সাধারণ চ্যানেল নেই। শুধুমাত্র টফিতে চলমান লাইভ ম্যাচ বা টুর্নামেন্ট (EPL, SAFF, Asia Cup, UEFA, ক্রিকেট) স্বয়ংক্রিয়ভাবে আসল লোগো সহ প্লেলিস্টে যোগ হবে এবং খেলা শেষ হওয়ার সাথে সাথে প্লেলিস্ট থেকে সম্পূর্ণ মুছে যাবে।
        </p>
      </div>
      <div>
        <span style="background:rgba(0,0,0,0.4); padding:8px 16px; border-radius:12px; font-size:0.85rem; border:1px solid #334155;">
          অন-এয়ার লাইভ ম্যাচ: <strong style="color:#f43f5e; font-size:1.1rem;">${liveMatches.length}</strong> টি
        </span>
      </div>
    </div>

    ${liveMatches.length === 0 ? `
      <div class="empty-state">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🏟️</div>
        <h3>বর্তমানে কোনো লাইভ টুর্নামেন্ট বা ম্যাচ সম্প্রচার হচ্ছে না</h3>
        <p>টফিতে নতুন কোনো ম্যাচ বা টুর্নামেন্ট শুরু হওয়ার সাথে সাথেই এই পেজে ও প্লেলিস্টে চলে আসবে।</p>
      </div>
    ` : `
      <div class="matches-grid">
        ${liveMatches.map(m => {
          const streamId = m.stream_id || m.slug;
          const directToffeeUrl = `${CONFIG.CDN_SPORT_URL}/${streamId}/index.m3u8?${tokenParam}`;
          const webStreamUrl = `/stream/${streamId}/index.m3u8`;
          return `
          <div class="match-card">
            <div class="badge-status ${m.status === 'LIVE NOW' ? 'status-live' : 'status-upcoming'}">
              ${m.status}
            </div>
            <img class="match-logo" src="${m.logo}" alt="${m.name}" onerror="this.src='https://assets-prod.services.toffeelive.com/toffee/images/230f45cf-22a3-4f5b-b923-a7b28e41a5da.jpeg'">
            <div class="match-title">${m.name}</div>
            <div class="match-team">${m.team_name || m.title}</div>
            <div class="match-actions">
              <button class="btn btn-primary" style="flex:1; justify-content:center;" onclick="playMatch('${webStreamUrl}', '${(m.name || '').replace(/'/g, "\\'")}', '${directToffeeUrl}')">▶ প্লে</button>
              <button class="btn btn-secondary" onclick="copyStream('${directToffeeUrl}')" title="সরাসরি টফি সিডিএন লিংক কপি">📋 লিংক</button>
            </div>
          </div>
          `;
        }).join("")}
      </div>
    `}
  </main>

  <!-- লাইভ ওয়েব প্লেয়ার মোডাল (এইচটিএমএল৫ ভিডিও প্লেয়ার + ডাইরেক্ট অটো-আপডেট লিংক) -->
  <div id="playerModal" class="modal">
    <div class="modal-box">
      <div class="modal-bar">
        <h3 id="playerTitle" style="font-size: 0.95rem; color: #f8fafc; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 50%;">লাইভ প্লেয়ার</h3>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <button id="unmuteBtn" class="btn btn-secondary" style="padding:4px 10px; font-size:0.75rem; background:#10b981; color:#fff;" onclick="toggleMute()">🔊 সাউন্ড অন</button>
          <a id="vlcLinkBtn" href="#" class="btn btn-secondary" style="padding:4px 10px; font-size:0.75rem;">📺 VLC</a>
          <button class="modal-close" onclick="closePlayer()">&times;</button>
        </div>
      </div>
      <div class="video-wrap">
        <video id="liveVideo" controls playsinline muted style="width:100%; height:100%; background:#000;"></video>
      </div>
      <div style="padding: 0.75rem 1.25rem; background:#111827; border-top: 1px solid #1e293b; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
        <span style="font-size:0.75rem; color:#94a3b8; display:flex; align-items:center; gap:6px;">
          <span class="live-dot" style="width:8px; height:8px;"></span>
          টফি অফিশিয়াল সিডিএন লাইভ স্ট্রিম (অটো-টোকেন ইঞ্জিন সক্রিয়)
        </span>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding:4px 10px; font-size:0.75rem;" onclick="copyCurrentStream()">📋 সিডিএন লিংক</button>
          <button class="btn btn-secondary" style="padding:4px 10px; font-size:0.75rem;" onclick="downloadCurrentM3u()">📥 M3U ফাইল</button>
          <a id="extPlayerBtn" href="#" target="_blank" class="btn btn-primary" style="padding:4px 10px; font-size:0.75rem;">🚀 নতুন ট্যাবে</a>
        </div>
      </div>
    </div>
  </div>

  <div id="toast" class="toast">লিংক কপি করা হয়েছে!</div>

  <footer>
    <p>Shamim IPTV &bull; ১০০% সরাসরি Toffee অফিশিয়াল সিডিএন &bull; সাবস্ক্রাইবার অটো-টোকেন ইঞ্জিন সক্রিয়</p>
  </footer>

  <script>
    let currentStreamUrl = "";
    let hlsInstance = null;

    function playMatch(webStreamUrl, title, directCdnUrl) {
      currentStreamUrl = directCdnUrl || webStreamUrl;
      const modal = document.getElementById("playerModal");
      const video = document.getElementById("liveVideo");
      const vlcBtn = document.getElementById("vlcLinkBtn");
      const extBtn = document.getElementById("extPlayerBtn");
      const unmuteBtn = document.getElementById("unmuteBtn");
      
      document.getElementById("playerTitle").innerText = title;
      vlcBtn.href = "vlc://" + (directCdnUrl || webStreamUrl);
      extBtn.href = directCdnUrl || webStreamUrl;

      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }

      video.muted = true;
      if (unmuteBtn) unmuteBtn.innerText = "🔊 সাউন্ড অন";

      if (Hls.isSupported()) {
        hlsInstance = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 60
        });
        hlsInstance.loadSource(webStreamUrl);
        hlsInstance.attachMedia(video);
        hlsInstance.on(Hls.Events.MANIFEST_PARSED, function() {
          video.play().catch(e => console.log("Autoplay notice:", e));
        });
        hlsInstance.on(Hls.Events.ERROR, function(event, data) {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hlsInstance.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hlsInstance.recoverMediaError();
                break;
              default:
                hlsInstance.destroy();
                break;
            }
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = webStreamUrl;
        video.play().catch(e => console.log("Autoplay notice:", e));
      }

      modal.style.display = "flex";
    }

    function toggleMute() {
      const video = document.getElementById("liveVideo");
      const unmuteBtn = document.getElementById("unmuteBtn");
      if (video.muted) {
        video.muted = false;
        unmuteBtn.innerText = "🔇 মিউট";
        unmuteBtn.style.background = "#475569";
      } else {
        video.muted = true;
        unmuteBtn.innerText = "🔊 সাউন্ড অন";
        unmuteBtn.style.background = "#10b981";
      }
    }

    function downloadCurrentM3u() {
      if (!currentStreamUrl) return;
      const title = document.getElementById("playerTitle").innerText || "toffee_live_match";
      const lines = [
        "#EXTM3U",
        "#EXTINF:-1," + title,
        "#EXTVLCOPT:http-user-agent=Mozilla/5.0",
        "#EXTVLCOPT:http-referrer=https://toffeelive.com/",
        currentStreamUrl
      ];
      const content = lines.join(String.fromCharCode(10));
      const blob = new Blob([content], { type: "application/x-mpegurl" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = (title.replace(/[^a-zA-Z0-9_\-]/g, "_") || "match") + ".m3u";
      a.click();
      showToast("প্লেলিস্ট ফাইল ডাউনলোড হয়েছে!");
    }

    function closePlayer() {
      const modal = document.getElementById("playerModal");
      const video = document.getElementById("liveVideo");
      if (hlsInstance) {
        hlsInstance.destroy();
        hlsInstance = null;
      }
      video.pause();
      video.removeAttribute("src");
      video.load();
      modal.style.display = "none";
    }

    function copyCurrentStream() {
      if (currentStreamUrl) {
        navigator.clipboard.writeText(currentStreamUrl).then(() => showToast("ম্যাচ স্ট্রিম লিংক কপি করা হয়েছে!"));
      }
    }

    function copyPlaylist() {
      const url = window.location.origin + "/sports.m3u";
      navigator.clipboard.writeText(url).then(() => showToast("প্লেলিস্ট লিংক কপি করা হয়েছে!"));
    }

    function copyStream(url) {
      navigator.clipboard.writeText(url).then(() => showToast("ম্যাচ স্ট্রিম লিংক কপি করা হয়েছে!"));
    }

    function showToast(msg) {
      const t = document.getElementById("toast");
      t.innerText = msg;
      t.style.display = "block";
      setTimeout(() => { t.style.display = "none"; }, 2500);
    }
    setTimeout(() => { window.location.reload(); }, 120000);
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60"
      }
    });
  }
};
