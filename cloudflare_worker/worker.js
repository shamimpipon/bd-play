/**
 * =========================================================================
 * SHAMIM IPTV - TOFFEE LIVE TV (CLOUDFLARE WORKER)
 * =========================================================================
 * 
 * GitHub: https://github.com/shamimpipon/bd-play
 * 
 * ১০০% সম্পূর্ণ স্বাধীন সংস্করণ (কোনো তৃতীয় পক্ষের লিংক ব্যতীত)
 */

// ১. কনফিগারেশন - Shamim IPTV
const CONFIG = {
  PLAYLIST_NAME: "Shamim IPTV - Toffee Live",
  OWNER_NAME: "Shamim IPTV",
  TELEGRAM_URL: "https://t.me/shamim_iptv",

  // আপনার নিজস্ব গিটহাব রিপোজিটরি
  MY_GITHUB_USERNAME: "shamimpipon",
  MY_REPO_NAME: "bd-play",

  // অ্যাডমিন সিক্রেট কি
  ADMIN_SECRET: "shamim123",

  CDN_BASE_URL: "https://prod-linear-media.toffeelive.com/cdn/live",

  // সক্রিয় ফলব্যাক টোকেন
  FALLBACK_TOKEN: "Expires=1796214484~Starts=1796210884~URLPrefix=aHR0cHM6Ly9wcm9kLWxpbmVhci1tZWRpYS50b2ZmZWVsaXZlLmNvbQ~Data=eyJzdWJzY3JpYmVyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIn0~Signature=JAT6Y0qA1hOqIjSysktYqd15csmHCXPoD4Rhsje8op-3EM3hnDIGJSxIDpQjnYdP4UWcfjpNzuqMyZ3qpdwrCw",

  // সক্রিয় স্পোর্টস (SAFF) ফলব্যাক টোকেন
    // আপনার অফিশিয়াল পেইড সাবস্ক্রিপশন অ্যাক্সেস কি (১৩ জানুয়ারি ২০২৭ পর্যন্ত বৈধ)
  SUBSCRIBER_ACCESS_TOKEN: "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJodHRwczovL3RvZmZlZWxpdmUuY29tIiwiY291bnRyeSI6IkJEIiwiZF9pZCI6ImRmYjk0MjVlLTE3MWQtNDkxYy1hMTdkLWY5MDQxZmYyZGNiNyIsImV4cCI6MTc5OTg0MzA4MSwiaWF0IjoxNzk1OTU1MDgxLCJpc3MiOiJ0b2ZmZWVsaXZlLmNvbSIsImp0aSI6IjYyODQyZDY3LWQyYTgtNGJlOC1hNGFlLTk2NDEyOTc4ZWI0N18xNzk1OTU1MDgxIiwicHJvdmlkZXIiOiJ0b2ZmZWUiLCJyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIiwic19pZCI6ImIzOTE0ZjRhLWU5YzItNGE2MC05ZTg2LWIyNWMyZmQ5MWYyNCIsInRva2VuIjoiYWNjZXNzIiwidHlwZSI6InN1YnNjcmliZXIifQ.am2w-armZsrfCLVjUfynetHKnuFG8Rej2UHQw8PqjgjXT6kM7lrU3yGR2QVPHeJl7qZ4kZgozCaw9UT4691kdQ",
  FALLBACK_SPORT_TOKEN: "Expires=1796218084~Starts=1796210884~URLPrefix=aHR0cHM6Ly9wcm9kLWNkbjAxLWxpdmUudG9mZmVlbGl2ZS5jb20~Data=eyJzdWJzY3JpYmVyX2lkIjoiYjU1YTQ4MGEtYzczMC00YjI1LTg5OTEtYjYzMjk2YTE3MWMyIn0~Signature=EbsQ8RkNcbixkRUsSd6_74z3MD8A9uR6NqrviSskd9nsO9N-jQONdYnQ5-lhKRahKATNgzvAVrh4d7jaL_EDCQ",

  // শুধুমাত্র আপনার নিজস্ব রিপোজিটরি ব্যাকআপ
  BACKUP_SOURCES: [
    "https://raw.githubusercontent.com/shamimpipon/bd-play/main/toffee_tokens.json",
    "https://raw.githubusercontent.com/shamimpipon/bd-play/main/bd_playlist.json"
  ]
};

// চ্যানেল তালিকা (মোট ${channels.length} টি লাইভ চ্যানেল)
const CHANNELS = [
  {
    "id": "py5j-JQBv9knK3AHxDTY",
    "name": "Sony Ten Sports 1 HD",
    "slug": "sony_sports_1_hd",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/py5j-JQBv9knK3AHxDTY/posters/ea3358b9-2bec-4615-a889-daa2e396c74c.webp"
  },
  {
    "id": "sy5m-JQBv9knK3AHYTTk",
    "name": "Sony Ten Sports 2 HD",
    "slug": "sony_sports_2_hd",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/sy5m-JQBv9knK3AHYTTk/posters/5e40bf0e-633f-4d37-a3b2-3d606f0ac19a.png"
  },
  {
    "id": "vi5n-JQBv9knK3AHqzTC",
    "name": "Sony Ten Sports 5 HD",
    "slug": "sony_sports_5_hd",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/vi5n-JQBv9knK3AHqzTC/posters/d171fd4d-0369-4213-b0c5-e241974f5459.png"
  },
  {
    "id": "ra2x_pQBrjBfS2_RWG9l",
    "name": "Sony Ten Cricket",
    "slug": "ten_cricket",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/ra2x_pQBrjBfS2_RWG9l/posters/795170c2-ec78-457e-9fa0-54a23d23361c.webp"
  },
  {
    "id": "-Xz3PJwBcqxnFHJBDAlE",
    "name": "Eurosport HD",
    "slug": "euro_sports_hd",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/f_png,w_300,q_85/Uy6Q-JQBv9knK3AHcDUQ/posters/01709bcd-6d53-4710-a64f-bc49cecf1d61.webp"
  },
  {
    "id": "V__o054BObUt2AG6LL5C",
    "name": "WC Match Recap",
    "slug": "fifa_world_cup",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/V__o054BObUt2AG6LL5C/posters/84590b8d-6430-4ba8-a0a5-757bf2f57c05.png"
  },
  {
    "id": "JdjLpqEBalKyvLQIrDPD",
    "name": "বাংলাদেশ বনাম পাকিস্তান (SAFF Live 4 Bangla)",
    "slug": "saff_live_4",
    "stream_id": "SAFF-2026-4",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/JdjLpqEBalKyvLQIrDPD/posters/c10ba186-b4d2-4818-97fb-4c0b181690e6.png",
    "type": "saff_live",
    "is_dynamic": true
  },
  {
    "id": "9dijmqEBalKyvLQIIAFj",
    "name": "BAN vs PAK (SAFF Live 2)",
    "slug": "saff_live_2",
    "stream_id": "SAFF-2026-2",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/9dijmqEBalKyvLQIIAFj/posters/0efcb1c4-0ae9-4648-bedb-1a1f97f3ad54.png",
    "type": "saff_live",
    "is_dynamic": true
  },
  {
    "id": "JS1AqZgBNnOkwJLWlwg-",
    "name": "MCI vs FUL (EPL channel 1)",
    "slug": "epl_channel_1",
    "stream_id": "EPL-2026-1",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/JS1AqZgBNnOkwJLWlwg-/posters/5dfa7671-cacb-43ee-8977-f4b4ebf32bda.png",
    "type": "saff_live",
    "is_dynamic": true
  },
  {
    "id": "I4fIpqEBJIOHmUelirBF",
    "name": "ভারত বনাম ভুটান (SAFF Live 3 Bangla)",
    "slug": "saff_live_3",
    "stream_id": "SAFF-2026-3",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/I4fIpqEBJIOHmUelirBF/posters/9ee7c679-a4e3-4725-90f4-69f5d2c3560a.png",
    "type": "saff_live",
    "is_dynamic": true
  },
  {
    "id": "itdbVKEBalKyvLQI94RR",
    "name": "IND vs BHU (SAFF Live 1)",
    "slug": "saff_live_1",
    "stream_id": "SAFF-2026-1",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/itdbVKEBalKyvLQI94RR/posters/0a425276-4456-4455-b03a-e722d9e808aa.png",
    "type": "saff_live",
    "is_dynamic": true
  },
  {
    "id": "F9UM56ABalKyvLQIr9B1",
    "name": "AWSN TV",
    "slug": "awsn",
    "category": "Sports",
    "logo": "https://assets-prod.services.toffeelive.com/F9UM56ABalKyvLQIr9B1/posters/26081e64-671e-44a8-95ba-a692bfaae49c.jpeg"
  },
  {
    "id": "Xi_Ga5oBNnOkwJLWkhKP",
    "name": "Somoy TV",
    "slug": "somoy_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/Xi_Ga5oBNnOkwJLWkhKP/posters/ef2899d5-1ae0-4fee-aee5-45f9b0b3ba80.png"
  },
  {
    "id": "PiL635oBEef-9-uV2uCe",
    "name": "Jamuna TV",
    "slug": "jamuna_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/PiL635oBEef-9-uV2uCe/posters/36f380e0-6c71-4b27-a73b-2afb3ce7e982.png"
  },
  {
    "id": "PS_La5oBNnOkwJLWLRN_",
    "name": "Ekattor TV",
    "slug": "ekattor_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/PS_La5oBNnOkwJLWLRN_/posters/e8c444fd-ee3b-4bf3-bb0a-f969bc295f82.png"
  },
  {
    "id": "ES_cZZsBNnOkwJLW1Oz1",
    "name": "Independent TV",
    "slug": "independent_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/ES_cZZsBNnOkwJLW1Oz1/posters/b872b8f5-cb6b-45a1-a1cd-7609df51d614.png"
  },
  {
    "id": "wHLVIJ4B7a1HdMSjaGLJ",
    "name": "NTV",
    "slug": "n_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/wHLVIJ4B7a1HdMSjaGLJ/posters/83b89557-3ae8-4ca8-8c5d-3c617359c738.png"
  },
  {
    "id": "qnv835oBcqxnFHJBuQcB",
    "name": "Channel i",
    "slug": "channel_i",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/qnv835oBcqxnFHJBuQcB/posters/348dfac3-c1e0-485d-a72b-3d282c9e2c73.png"
  },
  {
    "id": "o3v235oBcqxnFHJBkAdC",
    "name": "Ekhon TV",
    "slug": "ekhon_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/o3v235oBcqxnFHJBkAdC/posters/159af631-796d-4342-a2a7-c272f32bcd32.png"
  },
  {
    "id": "6Hz1PJwBcqxnFHJBhgkV",
    "name": "Desh TV",
    "slug": "desh_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/6Hz1PJwBcqxnFHJBhgkV/posters/845f1e3f-987a-47cc-a48d-ee12d8f4d419.png"
  },
  {
    "id": "JiK-_poBEef-9-uVZv6L",
    "name": "Bangla TV",
    "slug": "bangla_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/JiK-_poBEef-9-uVZv6L/posters/757a328e-70d6-45de-b093-0a843c69ade7.png"
  },
  {
    "id": "WyPuDJsBEef-9-uVUA_z",
    "name": "Channel S",
    "slug": "channel_s_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/WyPuDJsBEef-9-uVUA_z/posters/ea20055c-a824-443c-8083-ce8e2da8b922.png"
  },
  {
    "id": "0y_tDJsBNnOkwJLWNrdE",
    "name": "Global TV",
    "slug": "globaltv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/0y_tDJsBNnOkwJLWNrdE/posters/2ff058e1-630f-4657-8dc6-b677e65642c5.png"
  },
  {
    "id": "KECGB54BuUSiBsg_dHyj",
    "name": "Rajdhani TV",
    "slug": "rajdhani_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/KECGB54BuUSiBsg_dHyj/posters/58af9c58-ed80-458c-af13-cf381680cec6.png"
  },
  {
    "id": "MyK__poBEef-9-uVmf5l",
    "name": "Asian TV",
    "slug": "asian_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/MyK__poBEef-9-uVmf5l/posters/1eadef5b-28e7-4dc2-b42f-c67a3357c9a0.png"
  },
  {
    "id": "wCM3l5sBEef-9-uVXFvD",
    "name": "Ananda TV",
    "slug": "anandatv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/wCM3l5sBEef-9-uVXFvD/posters/d80f7aee-5bd7-4edc-97eb-ead0e3ebbe09.png"
  },
  {
    "id": "bns4l5sBcqxnFHJBVZ32",
    "name": "Bijoy TV",
    "slug": "bijoytv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/bns4l5sBcqxnFHJBVZ32/posters/feaf9f3d-cc3b-4a3d-81a3-2cb703e561eb.png"
  },
  {
    "id": "FHz5PJwBcqxnFHJBdAqW",
    "name": "Nexus TV",
    "slug": "nexus_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/FHz5PJwBcqxnFHJBdAqW/posters/419869ac-8ddf-4909-86c1-b69f0a3adf13.png"
  },
  {
    "id": "-Xz3PJwBcqxnFHJBDAlE",
    "name": "Mohona TV",
    "slug": "mohona_tv",
    "category": "Bangla TV",
    "logo": "https://assets-prod.services.toffeelive.com/-Xz3PJwBcqxnFHJBDAlE/posters/fecea361-8b60-4aeb-a530-6e27eee8178a.png"
  },
  {
    "id": "kK2aX5UBrjBfS2_RBcKf",
    "name": "Zee Bangla",
    "slug": "zee_bangla",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/kK2aX5UBrjBfS2_RBcKf/posters/ba5dd8dc-4f87-414a-b57f-c9ecdeda5253.png"
  },
  {
    "id": "xi6xX5UBv9knK3AH9aMk",
    "name": "Sony Aath",
    "slug": "sonyaath",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/xi6xX5UBv9knK3AH9aMk/posters/f4db1c12-b10f-46e8-a09b-e0efb8820970.png"
  },
  {
    "id": "ltPQX5UBm1RY_In7b3F1",
    "name": "Zee TV HD",
    "slug": "zee_tv_hd",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/ltPQX5UBm1RY_In7b3F1/posters/d039d9df-9877-4969-a0b6-56888ebe2385.png"
  },
  {
    "id": "-y50-JQBv9knK3AHLzSn",
    "name": "Sony Entertainment Television HD",
    "slug": "sonyentertainmnt_hd",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/-y50-JQBv9knK3AHLzSn/posters/0ab48ac0-ec84-4ca2-9601-746ff3cb809e.webp"
  },
  {
    "id": "2S5t-JQBv9knK3AHJTTW",
    "name": "Sony Entertainment Television",
    "slug": "sony_entertainment",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/2S5t-JQBv9knK3AHJTTW/posters/ae74f943-77c9-4395-a16c-8ed84b439080.webp"
  },
  {
    "id": "ES55-JQBv9knK3AHNDWC",
    "name": "Sony SAB HD",
    "slug": "sonysab_hd",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/ES55-JQBv9knK3AHNDWC/posters/13411be9-62b9-4a99-a062-b6e91dfb1099.webp"
  },
  {
    "id": "5cwRnZUBtpl-Sbt7wWrN",
    "name": "&TV HD",
    "slug": "and_tv_hd",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/5cwRnZUBtpl-Sbt7wWrN/posters/5779ade3-e9ba-4107-b3da-bae6f891500a.png"
  },
  {
    "id": "7x0Jd5YBEef-9-uVv_Gy",
    "name": "Zee Anmol",
    "slug": "zee_anmol",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/7x0Jd5YBEef-9-uVv_Gy/posters/f9c07bfc-9fde-40d0-91a1-e28c5840f400.png"
  },
  {
    "id": "DNMXs5UBm1RY_In7IJ72",
    "name": "Toffee TV",
    "slug": "toffee_drama",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/DNMXs5UBm1RY_In7IJ72/posters/737b5c6e-8435-4cd8-81de-16a499fa6f4e.png"
  },
  {
    "id": "DK8dd5YBrjBfS2_Ru22e",
    "name": "Zing",
    "slug": "zing_sd",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/DK8dd5YBrjBfS2_Ru22e/posters/a4e57fd0-1853-4540-a9bc-0265ee43b5cb.png"
  },
  {
    "id": "PS6F-JQBv9knK3AHqjVz",
    "name": "B4U Music",
    "slug": "b4u_music",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/PS6F-JQBv9knK3AHqjVz/posters/0f83ee72-be0f-4861-94df-30b158d3df8d.webp"
  },
  {
    "id": "0C63X5UBv9knK3AHxaOs",
    "name": "HUM",
    "slug": "hum_tv",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/0C63X5UBv9knK3AHxaOs/posters/6dce1143-1045-4fec-ac4f-86d2bfb32447.png"
  },
  {
    "id": "WtPBX5UBm1RY_In7mXEU",
    "name": "HUM Sitaray",
    "slug": "hum_sitaray",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/WtPBX5UBm1RY_In7mXEU/posters/188d51f6-aeef-41ed-835b-e25ff911e209.png"
  },
  {
    "id": "T9O9X5UBm1RY_In7UXFv",
    "name": "HUM Masala",
    "slug": "hum_masala",
    "category": "Entertainment",
    "logo": "https://assets-prod.services.toffeelive.com/T9O9X5UBm1RY_In7UXFv/posters/30e0f372-eb3e-4cf9-be1e-b196a40c2fc7.png"
  },
  {
    "id": "-C7MX5UBv9knK3AHdKOi",
    "name": "Zee Bangla Cinema",
    "slug": "zee_bangla_cinema",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/-C7MX5UBv9knK3AHdKOi/posters/e37fef13-9bf3-4ecc-8b74-fca091874fa0.png"
  },
  {
    "id": "Ai51-JQBv9knK3AH_jWs",
    "name": "Sony MAX HD",
    "slug": "sony_max_hd",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/Ai51-JQBv9knK3AH_jWs/posters/663e52a6-1a9f-4458-b4aa-7c03d84972f1.webp"
  },
  {
    "id": "Ay52-JQBv9knK3AHFDWt",
    "name": "Sony MAX",
    "slug": "sony_max",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/Ay52-JQBv9knK3AHFDWt/posters/00afb30b-3c19-4c4c-abd8-891db94e4767.webp"
  },
  {
    "id": "Ii5_-JQBv9knK3AHLDV3",
    "name": "Sony MAX 2",
    "slug": "sonymax_2",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/Ii5_-JQBv9knK3AHLDV3/posters/d961cc87-81b6-4b30-8414-8c0af2774818.webp"
  },
  {
    "id": "Ly6C-JQBv9knK3AHOjXt",
    "name": "Sony PIX HD",
    "slug": "sonypix_hd",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/Ly6C-JQBv9knK3AHOjXt/posters/252e64ca-8d99-46e7-a951-e10c1703c11d.webp"
  },
  {
    "id": "5y7HX5UBv9knK3AHs6Nk",
    "name": "Zee Cinema HD",
    "slug": "zee_cinema_hd",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/5y7HX5UBv9knK3AHs6Nk/posters/7582fb79-c15f-4247-ba5b-1d2dd27f3d71.png"
  },
  {
    "id": "Pc3RD5YBtpl-Sbt7doxr",
    "name": "Zee Action",
    "slug": "zee_action",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/Pc3RD5YBtpl-Sbt7doxr/posters/33d667ae-bcc3-4f6b-b376-76c552136923.png"
  },
  {
    "id": "OnSlPJYBcqxnFHJB6lFX",
    "name": "Zee Bollywood",
    "slug": "zee_bollywood",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/OnSlPJYBcqxnFHJB6lFX/posters/d9ccb2a6-227f-4a41-8714-efaddab5cf5e.png"
  },
  {
    "id": "U3QEd5YBcqxnFHJBpYzc",
    "name": "Zee Cafe",
    "slug": "zee_cafe_hd",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/U3QEd5YBcqxnFHJBpYzc/posters/8bc7ae1b-1a46-4b76-bdb1-13c7dbd3a95c.png"
  },
  {
    "id": "QMwWnZUBtpl-Sbt7S2sx",
    "name": "& Pictures HD",
    "slug": "andpicture_hd",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/QMwWnZUBtpl-Sbt7S2sx/posters/8cad9a82-842a-47bf-a060-f17011f11c07.png"
  },
  {
    "id": "PC6F-JQBv9knK3AHlTUO",
    "name": "B4U Movies APAC",
    "slug": "b4u_movies",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/PC6F-JQBv9knK3AHlTUO/posters/fb0243ba-39a0-4101-a78c-c197be550c6c.webp"
  },
  {
    "id": "CXz4PJwBcqxnFHJBPwrG",
    "name": "Movie Bangla",
    "slug": "movie_bangla",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/CXz4PJwBcqxnFHJBPwrG/posters/2f913e34-3a6c-45e6-9f1f-97bf129a2ff5.png"
  },
  {
    "id": "b60Ss5UBrjBfS2_RJPb8",
    "name": "Toffee Movies",
    "slug": "toffee_movie",
    "category": "Movies",
    "logo": "https://assets-prod.services.toffeelive.com/b60Ss5UBrjBfS2_RJPb8/posters/c68ede73-0be0-41b7-9130-9628a16f2feb.png"
  },
  {
    "id": "1y6e-JQBv9knK3AHNDWb",
    "name": "Cartoon Network HD +",
    "slug": "cartoon_network_hd",
    "category": "Kids",
    "logo": "https://assets-prod.services.toffeelive.com/1y6e-JQBv9knK3AHNDWb/posters/ee9ba01b-1bcf-436b-b273-7b857f0810fb.webp"
  },
  {
    "id": "mC6W-JQBv9knK3AHfDWA",
    "name": "Cartoon Network",
    "slug": "cartoon_network_sd",
    "category": "Kids",
    "logo": "https://assets-prod.services.toffeelive.com/mC6W-JQBv9knK3AHfDWA/posters/d2a02d82-fde4-4769-a6d9-95c0560e2120.webp"
  },
  {
    "id": "ny6W-JQBv9knK3AHujXC",
    "name": "POGO",
    "slug": "pogo_sd",
    "category": "Kids",
    "logo": "https://assets-prod.services.toffeelive.com/ny6W-JQBv9knK3AHujXC/posters/7e7c2afe-a663-4c09-983a-2d0fa0f1ca9a.webp"
  },
  {
    "id": "1i6e-JQBv9knK3AHHTXR",
    "name": "Discovery Kids",
    "slug": "discovery_kids",
    "category": "Kids",
    "logo": "https://assets-prod.services.toffeelive.com/1i6e-JQBv9knK3AHHTXR/posters/325887a7-84ea-4cf9-a6fd-6111ddc25671.webp"
  },
  {
    "id": "IC5_-JQBv9knK3AHFDXh",
    "name": "Sony YAY",
    "slug": "sonyyay",
    "category": "Kids",
    "logo": "https://assets-prod.services.toffeelive.com/IC5_-JQBv9knK3AHFDXh/posters/36df4012-80f2-4a98-9970-3b663f62093f.webp"
  },
  {
    "id": "KC6x-JQBv9knK3AHqjYc",
    "name": "Discovery HD",
    "slug": "discovery_hd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/KC6x-JQBv9knK3AHqjYc/posters/55e554f1-dbbb-47bd-97fe-fca878726c4c.webp"
  },
  {
    "id": "KS6x-JQBv9knK3AHwDZy",
    "name": "Discovery",
    "slug": "discovery_sd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/KS6x-JQBv9knK3AHwDZy/posters/6594d216-aaca-4eee-b6f5-bbc6b80feb15.webp"
  },
  {
    "id": "AS6s-JQBv9knK3AHDTZb",
    "name": "Discovery Science",
    "slug": "discovery_science",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/AS6s-JQBv9knK3AHDTZb/posters/eab8fd0f-9351-464c-b45e-332f38b49f4b.webp"
  },
  {
    "id": "Ay6s-JQBv9knK3AHJTY1",
    "name": "Discovery Turbo",
    "slug": "discovery_turbo",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/Ay6s-JQBv9knK3AHJTY1/posters/e8f65578-e82d-4e4a-a1ff-073becc5bd71.webp"
  },
  {
    "id": "Ni61-JQBv9knK3AHcDYc",
    "name": "Animal Planet HD",
    "slug": "animal_planet_hd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/Ni61-JQBv9knK3AHcDYc/posters/c16e8633-6b2a-401a-9cd6-ac26a4fcdedb.webp"
  },
  {
    "id": "Ny61-JQBv9knK3AHgzZ7",
    "name": "Animal Planet",
    "slug": "animal_planet_sd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/Ny61-JQBv9knK3AHgzZ7/posters/0909b36a-afd5-426a-93b3-4512800977db.webp"
  },
  {
    "id": "MC6C-JQBv9knK3AHUzUT",
    "name": "Sony BBC Earth HD",
    "slug": "sonybbc_earth_hd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/MC6C-JQBv9knK3AHUzUT/posters/a8c32fd3-2ba7-437c-85ac-de2f1b2fa6ca.webp"
  },
  {
    "id": "ay7uX5UBv9knK3AHs6TI",
    "name": "Investigation Discovery HD",
    "slug": "discovary_investigation_hd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/ay7uX5UBv9knK3AHs6TI/posters/deb3c186-b2e1-4a91-aafb-d86f9128b851.png"
  },
  {
    "id": "7S6j-JQBv9knK3AHbzXC",
    "name": "TLC HD",
    "slug": "tlc_hd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/7S6j-JQBv9knK3AHbzXC/posters/0973097c-bc5c-4b28-aaca-f04d6f6cb5e2.webp"
  },
  {
    "id": "7C6j-JQBv9knK3AHVzUA",
    "name": "TLC",
    "slug": "tlc_sd",
    "category": "Documentary",
    "logo": "https://assets-prod.services.toffeelive.com/7C6j-JQBv9knK3AHVzUA/posters/e8f84105-5efe-4e91-a0d4-18a0849cf2f2.webp"
  },
  {
    "id": "VC6Q-JQBv9knK3AHhTXt",
    "name": "CNN",
    "slug": "cnn",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/VC6Q-JQBv9knK3AHhTXt/posters/63e79814-8fcf-4c3e-bb66-408b2a402613.webp"
  },
  {
    "id": "7oPt_p8BJIOHmUelhXWj",
    "name": "DW",
    "slug": "dw_tv",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/7oPt_p8BJIOHmUelhXWj/posters/d6328092-9437-4806-8dc7-d00732d56832.png"
  },
  {
    "id": "G4ML_58BJIOHmUelNXZr",
    "name": "France 24",
    "slug": "france_24",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/G4ML_58BJIOHmUelNXZr/posters/becc2fba-4ed5-4f43-af2d-3c1ea2b4ee57.png"
  },
  {
    "id": "1YPq_p8BJIOHmUelSHXc",
    "name": "TRT World",
    "slug": "trt_world",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/1YPq_p8BJIOHmUelSHXc/posters/f65b0273-0f23-4b56-93dd-417224369105.png"
  },
  {
    "id": "CNT2_p8BalKyvLQIBSUG",
    "name": "Russia Today",
    "slug": "russia_today",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/CNT2_p8BalKyvLQIBSUG/posters/1e937055-a014-4274-bb69-b1b56d18c434.png"
  },
  {
    "id": "DYMI_58BJIOHmUelm3aK",
    "name": "CGTN",
    "slug": "cgtn",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/DYMI_58BJIOHmUelm3aK/posters/d8436322-804a-47b6-9a3f-62764c4622d5.png"
  },
  {
    "id": "rYOv_p8BJIOHmUelrnXh",
    "name": "Channel News Asia",
    "slug": "channels_news_asia",
    "category": "International News",
    "logo": "https://assets-prod.services.toffeelive.com/rYOv_p8BJIOHmUelrnXh/posters/d537453f-7e5b-45f3-9b52-42f6f65950c8.png"
  },
  {
    "id": "FdT9_p8BalKyvLQIpCUP",
    "name": "Saudi Quran",
    "slug": "saudi_quran",
    "category": "Islamic",
    "logo": "https://assets-prod.services.toffeelive.com/FdT9_p8BalKyvLQIpCUP/posters/6b39f2c6-6fe8-4720-a986-379e09968b5b.png"
  },
  {
    "id": "JNQA_58BalKyvLQIhiVD",
    "name": "Saudi Sunnah",
    "slug": "saudi_sunnah",
    "category": "Islamic",
    "logo": "https://assets-prod.services.toffeelive.com/JNQA_58BalKyvLQIhiVD/posters/11e764bf-7969-4dcb-a94c-937a3bde2a7f.png"
  },
  {
    "id": "jehEA54BIxFjn23xAmdw",
    "name": "Islamic TV",
    "slug": "islamic_tv",
    "category": "Islamic",
    "logo": "https://assets-prod.services.toffeelive.com/jehEA54BIxFjn23xAmdw/posters/2c276556-cbcd-4467-b627-4394bb20f250.png"
  }
];

// EPL সরাসরি Toffee অফিশিয়াল লিনিয়ার সিডিএন থেকে স্ট্রিম হবে

// ইন-মেমোরি ক্যাশ
let cachedToken = null;
let lastTokenFetchTime = 0;

// স্পোর্টস (SAFF) লাইভ hdntl টোকেন ক্যাশ
let cachedSportToken = null;

function isSportTokenValid(token, minBufferSec = 120) {
  if (!token || token.length < 30) return false;
  const m = token.match(/Expires=(\d+)/);
  if (!m) return true;
  return parseInt(m[1], 10) > Math.floor(Date.now() / 1000) + minBufferSec;
}

let lastSportTokenFetchTime = 0;
async function getSportToken(env) {
  const now = Date.now();
  if (cachedSportToken && isSportTokenValid(cachedSportToken) && (now - lastSportTokenFetchTime < 45 * 60 * 1000)) {
    return cachedSportToken;
  }
  if (env && env.SPORT_TOKEN && isSportTokenValid(env.SPORT_TOKEN)) {
    return env.SPORT_TOKEN;
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvToken = await env.TOFFEE_KV.get("SPORT_TOKEN");
      if (isSportTokenValid(kvToken)) {
        cachedSportToken = kvToken;
        lastSportTokenFetchTime = now;
        return kvToken;
      }
    } catch (e) {}
  }

  // সাবস্ক্রাইবার পেইড সেশন দিয়ে অটো-রিফ্রেশ (env -> KV -> ডিফল্ট কনফিগ)
  const subCandidates = [];
  if (env && env.SUBSCRIBER_TOKEN && env.SUBSCRIBER_TOKEN.length > 30) {
    subCandidates.push(env.SUBSCRIBER_TOKEN);
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvSub = await env.TOFFEE_KV.get("SUBSCRIBER_TOKEN");
      if (kvSub && kvSub.length > 30 && !subCandidates.includes(kvSub)) subCandidates.push(kvSub);
    } catch (e) {}
  }
  if (CONFIG.SUBSCRIBER_ACCESS_TOKEN && !subCandidates.includes(CONFIG.SUBSCRIBER_ACCESS_TOKEN)) {
    subCandidates.push(CONFIG.SUBSCRIBER_ACCESS_TOKEN);
  }

  const probeIds = ["JS1AqZgBNnOkwJLWlwg-", "HHnAgJkBcqxnFHJBabwO", "MXnGgJkBcqxnFHJBILyR", "LnlKhJkBcqxnFHJBU8GM"];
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
            "User-Agent": "Mozilla/5.0"
          },
          body: "{}"
        });
        if (pbRes.ok) {
          const pbData = await pbRes.json();
          const streamUrl = pbData?.playbackDetails?.data?.[0]?.url || "";
          if (streamUrl.includes("edge-cache-token=")) {
            const token = streamUrl.split("edge-cache-token=")[1].split("&")[0];
            cachedSportToken = token;
            lastSportTokenFetchTime = now;
            if (env && env.TOFFEE_KV) {
              env.TOFFEE_KV.put("SPORT_TOKEN", token, { expirationTtl: 5400 }).catch(() => {});
            }
            return token;
          }
        }
      } catch (errOne) {}
    }
  }

  if (env && env.SPORT_TOKEN && isSportTokenValid(env.SPORT_TOKEN)) {
    return env.SPORT_TOKEN;
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvToken = await env.TOFFEE_KV.get("SPORT_TOKEN");
      if (isSportTokenValid(kvToken)) return kvToken;
    } catch (e) {}
  }

  try {
    const ghRes = await fetch(`https://raw.githubusercontent.com/shamimpipon/bd-play/main/toffee_tokens.json?t=${Math.floor(now / 60000)}`, {
      headers: { "User-Agent": "Mozilla/5.0" },
      cf: { cacheTtl: 60 }
    });
    if (ghRes.ok) {
      const ghData = await ghRes.json();
      if (isSportTokenValid(ghData.sport_token)) {
        cachedSportToken = ghData.sport_token;
        lastSportTokenFetchTime = now;
        return ghData.sport_token;
      }
    }
  } catch (e) {}

  return isSportTokenValid(cachedSportToken, 0) ? cachedSportToken : CONFIG.FALLBACK_SPORT_TOKEN;
}

// টফির রিয়েল-টাইম স্পোর্টস ইভেন্ট ও লাইভ ম্যাচ সিঙ্ক ক্যাশ (২ মিনিট ক্যাশ)
let cachedDynamicSports = null;
let lastDynamicSportsFetch = 0;

/**
 * টফির অফিসিয়াল এপিআই থেকে সরাসরি লাইভ স্পোর্টস ম্যাচ সিঙ্ক করার ফাংশন
 * (ম্যাচ শেষ হয়ে ওয়েবসাইট থেকে মুছে গেলে অটো-রিমুভ হবে এবং নতুন ম্যাচ আসলে অটো-যুক্ত হবে)
 */
async function getLiveDynamicSports(env) {
  const now = Date.now();
  if (cachedDynamicSports && (now - lastDynamicSportsFetch < 60 * 1000)) {
    return cachedDynamicSports;
  }

  try {
    const dynamicMatches = [];
    const seenIds = new Set();
    const railIds = new Set([
      "032cc9194378b850b2fec39c6386fd1f", // Live TV (টফি অফিশিয়াল লাইভ টিভি রেইল)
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
      const railUrl = `https://content-prod.services.toffeelive.com/toffee/BD/DK/web/rail/generic/editorial-dynamic/${rid}`;
      try {
        const res = await fetch(railUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Origin": "https://toffeelive.com",
            "Referer": "https://toffeelive.com/"
          },
          cf: { cacheTtl: 60 }
        });
        if (!res.ok) return [];
        const data = await res.json();
        return data.list || (data.data && data.data.items) || [];
      } catch (e) {
        return [];
      }
    });

    const railResults = await Promise.allSettled(railFetches);

    for (const r of railResults) {
      if (r.status !== "fulfilled") continue;
      for (const item of r.value) {
        const team = (item.team_name || "").trim();
        const tags = (item.tags || []).map(t => String(t).toLowerCase());
        const title = (item.title || "").trim();
        const cid = item.id || "";
        const titleLower = title.toLowerCase();

        if (!cid || seenIds.has(cid)) continue;
        if (titleLower.includes("banner") || titleLower.includes("thumbnail") || titleLower.includes("watch party") || titleLower.includes("highlight") || titleLower.includes("recap")) continue;
        if (item.v_type && item.v_type !== "channels" && item.subType !== "Live_TV") continue;

        // ১. স্থায়ী সাধারণ চ্যানেল ব্ল্যাকলিস্ট (Somoy, NTV, Zee, Sony ইত্যাদি বাদ)
        const blacklist = ["sony", "eurosport", "awsn", "cricket", "somoy", "zee", "ntv", "atn", "channel i", "b4u", "ekattor", "jamuna", "independent", "dbc", "nagorik", "r tv", "channel 24", "boishakhi", "desh", "asian", "bijoy", "banglatv", "ananda", "gaan", "sangeet", "music", "recap", "hum"];
        if (blacklist.some(b => titleLower.includes(b))) continue;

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
        let chType = "saff_live";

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

        // রিয়েল-টাইম টাইমিং ও স্ট্যাটাস গণনা
        let timingLabel = "";
        let matchStatus = "LIVE NOW";

        if (item.targetEventTime) {
          const startTime = new Date(item.targetEventTime).getTime();
          let endTime = item.targetEventEndTime ? new Date(item.targetEventEndTime).getTime() : 0;
          if (endTime <= startTime) {
            endTime = startTime + 150 * 60 * 1000;
          }

          if (now >= startTime && now <= endTime + 30 * 60 * 1000) {
            timingLabel = "🔴 [LIVE NOW]";
            matchStatus = "LIVE NOW";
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
            // টফি ওয়েবসাইটে এখনো প্রদর্শন করা হচ্ছে এমন চ্যানেল
            matchStatus = "ON-AIR";
            timingLabel = "[📺 ON-AIR]";
          }
        } else {
          timingLabel = "🔴 [LIVE NOW]";
          matchStatus = "LIVE NOW";
        }

        const teamDisplayName = team ? `${team} (${title})` : title;
        const formattedName = timingLabel ? `${timingLabel} ${teamDisplayName}` : teamDisplayName;

        seenIds.add(cid);
        dynamicMatches.push({
          id: cid,
          name: formattedName,
          slug: slug,
          stream_id: streamId,
          category: "Sports",
          logo: logo || "https://assets-prod.services.toffeelive.com/toffee/images/230f45cf-22a3-4f5b-b923-a7b28e41a5da.jpeg",
          type: chType,
          is_dynamic: true,
          status: matchStatus
        });
      }
    }

    // সাজানো: LIVE NOW আগে, তারপর UPCOMING, তারপর ON-AIR
    dynamicMatches.sort((a, b) => {
      const order = { "LIVE NOW": 1, "UPCOMING": 2, "ON-AIR": 3 };
      return (order[a.status] || 99) - (order[b.status] || 99);
    });

    cachedDynamicSports = dynamicMatches;
    lastDynamicSportsFetch = now;
    return dynamicMatches;
  } catch (err) {
    console.warn("Dynamic sports fetch error:", err.message);
  }

  return cachedDynamicSports || CHANNELS.filter(c => c.is_dynamic);
}

/**
 * সকল সচল চ্যানেল প্রস্তুত করার ফাংশন (স্থায়ী চ্যানেল + লাইভ ডাইনামিক ম্যাচ)
 */
async function getAllActiveChannels(env) {
  const dynamicSports = await getLiveDynamicSports(env);
  const permanentChannels = CHANNELS.filter(c => !c.is_dynamic);

  const sportsIdx = permanentChannels.findIndex(c => c.category === "Sports");
  if (sportsIdx !== -1) {
    const combined = [...permanentChannels];
    combined.splice(sportsIdx, 0, ...dynamicSports);
    return combined;
  }
  return [...dynamicSports, ...permanentChannels];
}

/**
 * সরাসরি Toffee সার্ভার থেকে ফ্রেশ টোকেন পাওয়ার ফাংশন (Subscriber Engine + Device Fallback)
 */
async function fetchDirectFromToffee(env) {
  // ১. পেইড সাবস্ক্রাইবার সেশন দিয়ে সরাসরি ফ্রেশ Linear Media টোকেন সংগ্রহ
  const subCandidates = [];
  if (env && env.SUBSCRIBER_TOKEN && env.SUBSCRIBER_TOKEN.length > 30) {
    subCandidates.push(env.SUBSCRIBER_TOKEN);
  }
  if (env && env.TOFFEE_KV) {
    try {
      const kvSub = await env.TOFFEE_KV.get("SUBSCRIBER_TOKEN");
      if (kvSub && kvSub.length > 30 && !subCandidates.includes(kvSub)) subCandidates.push(kvSub);
    } catch (e) {}
  }
  if (CONFIG.SUBSCRIBER_ACCESS_TOKEN && !subCandidates.includes(CONFIG.SUBSCRIBER_ACCESS_TOKEN)) {
    subCandidates.push(CONFIG.SUBSCRIBER_ACCESS_TOKEN);
  }

  const linearProbeIds = ["ra2x_pQBrjBfS2_RWG9l", "-Xz3PJwBcqxnFHJBDAlE", "Xi_Ga5oBNnOkwJLWkhKP"];
  for (const subToken of subCandidates) {
    for (const pid of linearProbeIds) {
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
          const data = await pbRes.json();
          const streamUrl = data?.playbackDetails?.data?.[0]?.url || "";
          if (streamUrl.includes("edge-cache-token=")) {
            return streamUrl.split("edge-cache-token=")[1].split("&")[0];
          }
        }
      } catch (e) {}
    }
  }

  // ২. সেকেন্ডারি ডিভাইস-কুকি ফলব্যাক
  try {
    const homeRes = await fetch("https://toffeelive.com", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
      }
    });

    const setCookies = homeRes.headers.getSetCookie ? homeRes.headers.getSetCookie() : [];
    let deviceToken = null;
    const cookiePairs = [];

    for (const c of setCookies) {
      const part = c.split(";")[0];
      cookiePairs.push(part);
      if (part.startsWith("device_token=")) {
        deviceToken = part.replace("device_token=", "").trim();
      }
    }

    if (!deviceToken) return null;

    const pbRes = await fetch("https://entitlement-prod.services.toffeelive.com/toffee/BD/DK/web/playback/Xi_Ga5oBNnOkwJLWkhKP", {
      method: "POST",
      headers: {
        "Origin": "https://toffeelive.com",
        "Referer": "https://toffeelive.com/",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${deviceToken}`,
        "Cookie": cookiePairs.join("; "),
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      body: JSON.stringify({})
    });

    if (pbRes.ok) {
      const data = await pbRes.json();
      const streamUrl = data?.playbackDetails?.data?.[0]?.url || "";
      if (streamUrl.includes("edge-cache-token=")) {
        return streamUrl.split("edge-cache-token=")[1].split("&")[0];
      }
    }
  } catch (e) {
    console.warn("Direct Toffee extraction error:", e.message);
  }
  return null;
}

/**
 * ফ্রেশ টোকেন পাওয়ার মূল ফাংশন (Direct -> Your GitHub -> Fallback)
 */
async function getActiveToken(env) {
  // ১. ম্যানুয়ালি সেট করা বৈধ টোকেন থাকলে
  if (env && env.TOKEN && isSportTokenValid(env.TOKEN)) {
    return env.TOKEN;
  }

  // ২. ক্যাশ ভ্যালিড থাকলে (১৫ মিনিটের মধ্যে এবং মেয়াদ শেষ না হলে)
  const now = Date.now();
  if (cachedToken && isSportTokenValid(cachedToken) && (now - lastTokenFetchTime < 15 * 60 * 1000)) {
    return cachedToken;
  }

  // ৩. শেয়ার্ড KV-তে বৈধ টোকেন থাকলে সাথে সাথে ব্যবহার
  if (env && env.TOFFEE_KV) {
    try {
      const kvToken = await env.TOFFEE_KV.get("ACTIVE_TOKEN");
      if (isSportTokenValid(kvToken)) {
        cachedToken = kvToken;
        lastTokenFetchTime = now;
        return kvToken;
      }
    } catch (e) {}
  }

  // ৩. সরাসরি Toffee-র সার্ভার থেকে ফ্রেশ টোকেন নেওয়ার চেষ্টা
  const directToken = await fetchDirectFromToffee(env);
  if (directToken && isSportTokenValid(directToken)) {
    cachedToken = directToken;
    lastTokenFetchTime = now;
    if (env && env.TOFFEE_KV) {
      env.TOFFEE_KV.put("ACTIVE_TOKEN", directToken, { expirationTtl: 3600 }).catch(() => {});
    }
    return cachedToken;
  }

  // ৪. KV-তে বৈধ টোকেন থাকলে
  if (env && env.TOFFEE_KV) {
    try {
      const kvToken = await env.TOFFEE_KV.get("ACTIVE_TOKEN");
      if (isSportTokenValid(kvToken)) return kvToken;
    } catch (e) {}
  }

  // ৫. আপনার নিজের গিটহাব রিপোজিটরি ব্যাকআপ (মেয়াদ বৈধ থাকলে)
  for (const url of CONFIG.BACKUP_SOURCES) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        cf: { cacheTtl: 120 }
      });
      if (res.ok) {
        const data = await res.json();
        let found = null;
        if (data.linear_token) {
          found = data.linear_token;
        } else if (data.channels && Array.isArray(data.channels)) {
          const stream = data.channels.find(c => c.stream_url && c.stream_url.includes("edge-cache-token="));
          if (stream) found = stream.stream_url.split("edge-cache-token=")[1];
        }
        if (found && isSportTokenValid(found)) {
          cachedToken = found;
          lastTokenFetchTime = now;
          if (env && env.TOFFEE_KV) {
            env.TOFFEE_KV.put("ACTIVE_TOKEN", found, { expirationTtl: 3600 }).catch(() => {});
          }
          return cachedToken;
        }
      }
    } catch (err) {}
  }

  // ৬. ফলব্যাক টোকেন
  return isSportTokenValid(cachedToken, 0) ? cachedToken : CONFIG.FALLBACK_TOKEN;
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

    // ১. M3U প্লেলিস্ট রুট (/playlist.m3u, /playlist.txt)
    if (path === "/playlist.m3u" || path === "/toffee.m3u" || path === "/live.m3u" || path === "/playlist.txt" || path === "/toffee.txt" || path === "/live.txt") {
      const allChannels = await getAllActiveChannels(env);
      let m3u = "#EXTM3U\n";
      m3u += `# name: ${CONFIG.PLAYLIST_NAME}\n`;
      m3u += `# owner: ${CONFIG.OWNER_NAME}\n`;
      m3u += `# telegram: ${CONFIG.TELEGRAM_URL}\n`;
      m3u += `# generated_at: ${new Date().toISOString()}\n\n`;

      const sportToken = await getSportToken(env);
      const sportTokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);

      for (const ch of allChannels) {
        let streamUrl = `${origin}/live/${ch.slug}.m3u8`;
        // লাইভ স্পোর্টস চ্যানেলে সরাসরি অফিশিয়াল টফি সিডিএন লিংক (জিরো বাফারিং)
        if (ch.is_dynamic || ch.type === "saff_live") {
          const streamId = ch.stream_id || ch.slug;
          streamUrl = `https://prod-cdn01-live.toffeelive.com/live/${streamId}/index.m3u8?${sportTokenParam}`;
        }

        m3u += `#EXTINF:-1 tvg-id="${ch.id}" tvg-name="${ch.name}" tvg-logo="${ch.logo}" group-title="${ch.category}",${ch.name}\n`;
        m3u += `#EXTVLCOPT:http-user-agent=Mozilla/5.0\n`;
        m3u += `#EXTVLCOPT:http-referrer=https://toffeelive.com/\n`;
        m3u += `${streamUrl}\n\n`;
      }

      return new Response(m3u, {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/plain; charset=utf-8",
          "Content-Disposition": 'inline; filename="playlist.m3u"',
          "Cache-Control": "public, max-age=180"
        }
      });
    }

    // ২. JSON ডাটা রুট (/playlist.json)
    if (path === "/playlist.json" || path === "/channels.json") {
      const activeToken = await getActiveToken(env);
      const sportToken = await getSportToken(env);
      const sportTokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);
      const allChannels = await getAllActiveChannels(env);

      const jsonResponse = {
        playlist_info: {
          name: CONFIG.PLAYLIST_NAME,
          owner: CONFIG.OWNER_NAME,
          telegram: CONFIG.TELEGRAM_URL,
          github: "https://github.com/shamimpipon/bd-play",
          total_channels: allChannels.length,
          last_update: new Date().toISOString()
        },
        channels: allChannels.map(ch => ({
          ...ch,
          stream_url: `${origin}/live/${ch.slug}.m3u8`,
          direct_cdn_url: (ch.is_dynamic || ch.type === "saff_live" || ch.type === "epl" || ch.type === "bffl_live")
            ? `https://prod-cdn01-live.toffeelive.com/live/${ch.stream_id || ch.slug}/index.m3u8?${sportTokenParam}`
            : `${CONFIG.CDN_BASE_URL}/${ch.slug}/playlist.m3u8?edge-cache-token=${activeToken}`
        }))
      };

      return new Response(JSON.stringify(jsonResponse, null, 2), {
        headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
      });
    }

    // ৩. লাইভ স্ট্রিম হ্যান্ডলার (/live/:slug.m3u8)
    if (path.startsWith("/live/") && path.endsWith(".m3u8")) {
      const slug = path.replace("/live/", "").replace(".m3u8", "");
      const allChannels = await getAllActiveChannels(env);
      const channel = allChannels.find(c => c.slug === slug || c.id === slug || (c.stream_id && c.stream_id.toLowerCase() === slug.toLowerCase()));

      if (!channel) {
        return new Response("Channel not found", { status: 404, headers: corsHeaders });
      }

      // SAFF বা স্পোর্টস ইভেন্ট চ্যানেল হ্যান্ডলার (স্মার্ট ম্যানিফেস্ট প্রক্সি - জিরো বাফারিং)
      if (channel.type === "saff_live") {
        const sportToken = await getSportToken(env);
        const streamId = channel.stream_id || channel.slug;
        const tokenParam = sportToken.includes("hdntl=") ? sportToken : (sportToken.includes("~_GO=") ? `hdntl=${sportToken}` : `edge-cache-token=${sportToken}`);
        const targetUrl = `https://prod-cdn01-live.toffeelive.com/live/${streamId}/index.m3u8?${tokenParam}`;

        try {
          const streamRes = await fetch(targetUrl, {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
              "Referer": "https://toffeelive.com/",
              "Origin": "https://toffeelive.com"
            }
          });

          if (streamRes.ok) {
            const rawManifest = await streamRes.text();
            const baseUrl = `https://prod-cdn01-live.toffeelive.com/live/${streamId}/`;

            const rewrittenManifest = rawManifest
              .split("\n")
              .map(line => {
                const trimmed = line.trim();
                if (!trimmed || trimmed.startsWith("#")) return line;
                if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return line;
                return `${baseUrl}${trimmed}`;
              })
              .join("\n");

            return new Response(rewrittenManifest, {
              status: 200,
              headers: {
                ...corsHeaders,
                "Content-Type": "application/vnd.apple.mpegurl",
                "Cache-Control": "no-cache, no-store, must-revalidate",
                "Access-Control-Expose-Headers": "*"
              }
            });
          }
        } catch (e) {
          console.warn("Sport manifest proxy error:", e.message);
        }

        return Response.redirect(targetUrl, 302);
      }

      const activeToken = await getActiveToken(env);
      const targetCdnUrl = `${CONFIG.CDN_BASE_URL}/${slug}/playlist.m3u8?edge-cache-token=${activeToken}`;

      if (url.searchParams.get("mode") === "proxy") {
        try {
          const streamRes = await fetch(targetCdnUrl, {
            headers: {
              "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0",
              "Referer": "https://toffeelive.com/"
            }
          });
          const body = await streamRes.text();
          return new Response(body, {
            status: streamRes.status,
            headers: {
              ...corsHeaders,
              "Content-Type": "application/vnd.apple.mpegurl",
              "Cache-Control": "no-cache, no-store, must-revalidate"
            }
          });
        } catch (e) {
          return new Response("Stream fetch error: " + e.message, { status: 502, headers: corsHeaders });
        }
      }

      // 302 Redirect
      return Response.redirect(targetCdnUrl, 302);
    }

    // ৪. অ্যাডমিন টোকেন আপডেট রুট (/admin/token)
    if (path === "/admin/token") {
      let newToken = url.searchParams.get("set");
      let newSportToken = url.searchParams.get("set_sport") || url.searchParams.get("sport_token");
      let secret = url.searchParams.get("secret");

      if (request.method === "POST") {
        try {
          const body = await request.json();
          if (body.set) newToken = body.set;
          if (body.set_sport || body.sport_token) newSportToken = body.set_sport || body.sport_token;
          if (body.secret) secret = body.secret;
        } catch (e) {}
      }

      const expectedSecret = (env && env.ADMIN_SECRET) || CONFIG.ADMIN_SECRET;
      if (secret !== expectedSecret) {
        return new Response(JSON.stringify({ error: "Unauthorized: Invalid secret key" }), {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
        });
      }

      if (newSportToken) {
        newSportToken = newSportToken.trim();
        if (newSportToken.includes("hdntl=")) {
          const m = newSportToken.match(/hdntl=([^&\s]+)/);
          if (m) newSportToken = decodeURIComponent(m[1]);
        }
        cachedSportToken = newSportToken;
        if (env && env.TOFFEE_KV) {
          await env.TOFFEE_KV.put("SPORT_TOKEN", newSportToken);
        }
        return new Response(JSON.stringify({ 
          success: true, 
          message: "Sport token updated successfully", 
          sport_token_preview: newSportToken.substring(0, 40) + "..." 
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
        });
      }

      if (newToken) {
        newToken = newToken.trim();
        if (newToken.includes("edge-cache-token=")) {
          const m = newToken.match(/edge-cache-token=([^&\s]+)/);
          if (m) newToken = decodeURIComponent(m[1]);
        }
        cachedToken = newToken;
        lastTokenFetchTime = Date.now();
        if (env && env.TOFFEE_KV) {
          await env.TOFFEE_KV.put("ACTIVE_TOKEN", newToken);
        }
        return new Response(JSON.stringify({ 
          success: true, 
          message: "Token updated successfully", 
          token_preview: newToken.substring(0, 40) + "..." 
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
        });
      }

      const current = await getActiveToken(env);
      const currentSport = await getSportToken(env);
      return new Response(JSON.stringify({ current_active_token: current, current_sport_token: currentSport }), {
        headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
      });
    }

    // ৫. হোমপেজ / ওয়েব ড্যাশবোর্ড (/)
    const allChannels = await getAllActiveChannels(env);
    const currentSport = await getSportToken(env);
    let sportExpiryText = "অজানা";
    let isSportExpired = false;
    if (currentSport && currentSport.includes("Expires=")) {
      const expMatch = currentSport.match(/Expires=(\d+)/);
      if (expMatch) {
        const expSec = parseInt(expMatch[1]);
        const expDate = new Date(expSec * 1000);
        const nowSec = Math.floor(Date.now() / 1000);
        isSportExpired = expSec < nowSec;
        sportExpiryText = expDate.toLocaleString("bn-BD", { timeZone: "Asia/Dhaka" });
      }
    }
    const html = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${CONFIG.PLAYLIST_NAME}</title>
  <style>
    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --accent: #38bdf8;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --border: #334155;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background-color: var(--bg); color: var(--text); padding: 20px; line-height: 1.6; }
    .container { max-width: 900px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 30px; padding: 30px 20px; background: linear-gradient(135deg, #1e293b, #0f172a); border: 1px solid var(--border); border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.5); }
    h1 { font-size: 2.2rem; color: var(--accent); margin-bottom: 8px; }
    p.desc { color: var(--text-muted); font-size: 1.05rem; }
    .badge { display: inline-block; padding: 4px 14px; background: rgba(56, 189, 248, 0.15); color: var(--accent); border-radius: 20px; font-size: 0.85rem; font-weight: bold; margin-top: 10px; }
    .links-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 25px; }
    .links-card h2 { font-size: 1.2rem; margin-bottom: 15px; color: var(--text); border-bottom: 1px solid var(--border); padding-bottom: 10px; }
    .link-group { margin-bottom: 15px; }
    .link-group label { display: block; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 5px; font-weight: 600; }
    .input-box { display: flex; gap: 10px; }
    input[type="text"] { flex: 1; background: #0b1120; border: 1px solid var(--border); color: #38bdf8; padding: 10px 14px; border-radius: 8px; font-size: 0.95rem; font-family: monospace; }
    button.btn { background: var(--accent); color: #0f172a; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s; }
    button.btn:hover { background: #7dd3fc; }
    .channels-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
    .search-box { padding: 8px 14px; background: var(--card-bg); border: 1px solid var(--border); border-radius: 8px; color: var(--text); width: 220px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 15px; }
    .channel-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 10px; padding: 12px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
    .channel-logo { width: 64px; height: 64px; object-fit: contain; margin-bottom: 10px; border-radius: 8px; background: rgba(0,0,0,0.2); }
    .channel-name { font-size: 0.95rem; font-weight: 600; margin-bottom: 4px; }
    .channel-cat { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 10px; text-transform: uppercase; }
    .channel-play { display: inline-block; width: 100%; text-decoration: none; background: rgba(56, 189, 248, 0.1); color: var(--accent); padding: 6px; border-radius: 6px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(56, 189, 248, 0.2); }
    .channel-play:hover { background: var(--accent); color: #0f172a; }
    footer { text-align: center; margin-top: 40px; color: var(--text-muted); font-size: 0.85rem; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${CONFIG.PLAYLIST_NAME}</h1>
      <p class="desc">২৪/৭ লাইভ টিভি স্ট্রিমিং ও আইপিটিভি প্লেলিস্ট</p>
      <div class="badge">মোট চ্যানেল: ${allChannels.length} টি • সম্পূর্ণ স্বাধীন ও অটো-সিঙ্ক ইঞ্জিন</div>
    </div>

    <!-- লাইভ স্পোর্টস টোকেন ম্যানেজার কার্ড -->
    <div class="links-card" style="border: 1px solid #0284c7; background: linear-gradient(180deg, #1e293b, #0f172a); box-shadow: 0 4px 20px -2px rgba(2, 132, 199, 0.25);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px; border-bottom:1px solid var(--border); padding-bottom:10px;">
        <h2 style="margin:0; border:none; padding:0; color:#38bdf8; display:flex; align-items:center; gap:8px;">
          ⚡ লাইভ স্পোর্টস টোকেন ম্যানেজার
        </h2>
        <div>
          ${isSportExpired 
            ? `<span style="background:rgba(239,68,68,0.2); color:#ef4444; border:1px solid #ef4444; padding:4px 12px; border-radius:20px; font-size:0.8rem; font-weight:bold;">⚠️ মেয়াদ শেষ — টোকেন দিন</span>`
            : `<span style="background:rgba(34,197,94,0.2); color:#22c55e; border:1px solid #22c55e; padding:4px 12px; border-radius:20px; font-size:0.8rem; font-weight:bold;">🟢 টোকেন সক্রিয় (${sportExpiryText} পর্যন্ত)</span>`
          }
        </div>
      </div>

      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 12px;">
        খেলা চলাকালীন এক্সটেনশন (Sniffer) থেকে পাওয়া পুরো লিঙ্ক বা টোকেনটি নিচের বক্সে পেস্ট করে <strong>"টোকেন আপডেট করুন"</strong> বাটনে ক্লিক করলেই এক নিমেষে সব স্পোর্টস চ্যানেল সচল হয়ে যাবে।
      </p>

      <div class="link-group" style="margin-bottom:12px;">
        <label>স্পোর্টস টোকেন বা স্নিফারের সম্পূর্ণ লিংক পেস্ট করুন:</label>
        <div class="input-box">
          <input type="text" id="sport-token-input" placeholder="এখানে hdntl টোকেন বা Sniffer থেকে কপি করা সম্পূর্ণ লিংক পেস্ট করুন...">
        </div>
      </div>

      <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
        <input type="password" id="admin-secret" value="shamim123" placeholder="সিক্রেট কী" style="width: 130px; background: #0b1120; border: 1px solid var(--border); color: #94a3b8; padding: 10px; border-radius: 8px; font-size: 0.85rem;" title="Admin Secret Key">
        <button class="btn" onclick="updateSportToken()" id="btn-update-sport" style="background: #0284c7; color: white;">🚀 টোকেন আপডেট করুন</button>
        <span id="update-status" style="font-size: 0.88rem; font-weight: 500;"></span>
      </div>
    </div>

    <div class="links-card">
      <h2>📡 প্লেলিস্ট লিঙ্কসমূহ (IPTV Players)</h2>
      <div class="link-group">
        <label>M3U Playlist URL (TiviMate, OTT Navigator, VLC):</label>
        <div class="input-box">
          <input type="text" id="m3u-url" value="${origin}/playlist.m3u" readonly>
          <button class="btn" onclick="copyText('m3u-url')">কপি করুন</button>
        </div>
      </div>
      <div class="link-group">
        <label>JSON API Data URL:</label>
        <div class="input-box">
          <input type="text" id="json-url" value="${origin}/playlist.json" readonly>
          <button class="btn" onclick="copyText('json-url')">কপি করুন</button>
        </div>
      </div>
      <div style="background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.2); border-radius: 8px; padding: 12px 16px; margin-top: 15px; font-size: 0.85rem; color: #94a3b8;">
        💡 <strong>টিপস:</strong> ব্রাউজারের ডলবি অডিও সীমাবদ্ধতা এড়াতে এবং সব চ্যানেল ১০০% ফুল এইচডিতে দেখতে এই M3U লিংকটি <strong>TiviMate, OTT Navigator</strong> বা <strong>VLC</strong>-তে ব্যবহার করুন।
      </div>
    </div>

    <div class="channels-header">
      <h2>📺 চ্যানেল তালিকা (${allChannels.length})</h2>
      <input type="text" class="search-box" id="search" placeholder="চ্যানেল খুঁজুন..." oninput="filterChannels()">
    </div>

    <div class="grid" id="channels-grid">
      ${allChannels.map(ch => `
        <div class="channel-card" data-name="${ch.name.toLowerCase()}" data-cat="${ch.category.toLowerCase()}">
          <img class="channel-logo" src="${ch.logo}" alt="${ch.name}" loading="lazy" onerror="this.src='https://assets-prod.services.toffeelive.com/toffee/images/230f45cf-22a3-4f5b-b923-a7b28e41a5da.jpeg'">
          <div class="channel-name">${ch.name}</div>
          <div class="channel-cat">${ch.category}</div>
          <div style="display:flex; gap:6px; width:100%;">
            <a class="channel-play" href="${origin}/live/${ch.slug}.m3u8" target="_blank" style="flex:1;">▶ প্লে</a>
            <button class="btn" onclick="copyDirect('${origin}/live/${ch.slug}.m3u8')" style="padding:6px 10px; font-size:0.75rem; background:#334155; color:#f8fafc;" title="চ্যানেল লিংক কপি">📋</button>
          </div>
        </div>
      `).join("")}
    </div>

    <footer>
      <p>মালিকানা: <strong>${CONFIG.OWNER_NAME}</strong> | গিটহাব: <a href="https://github.com/shamimpipon/bd-play" target="_blank" style="color:var(--accent);">shamimpipon/toffee-bd</a></p>
    </footer>
  </div>

  <script>
    async function updateSportToken() {
      const inputEl = document.getElementById('sport-token-input');
      const secretEl = document.getElementById('admin-secret');
      const statusEl = document.getElementById('update-status');
      const btn = document.getElementById('btn-update-sport');

      let rawVal = inputEl.value.trim();
      const secret = secretEl.value.trim();

      if (!rawVal) {
        statusEl.innerHTML = '<span style="color: #ef4444;">⚠️ অনুগ্রহ করে টোকেন বা লিংক পেস্ট করুন!</span>';
        return;
      }

      if (rawVal.includes('hdntl=')) {
        const match = rawVal.match(/hdntl=([^&\s]+)/);
        if (match) rawVal = decodeURIComponent(match[1]);
      }

      statusEl.innerHTML = '<span style="color: #38bdf8;">⏳ আপডেট হচ্ছে... অপেক্ষা করুন</span>';
      btn.disabled = true;

      try {
        const res = await fetch('/admin/token?set_sport=' + encodeURIComponent(rawVal) + '&secret=' + encodeURIComponent(secret));
        const data = await res.json();

        if (res.ok && data.success) {
          statusEl.innerHTML = '<span style="color: #22c55e;">✅ টোকেন সফলভাবে আপডেট হয়েছে! সব স্পোর্টস চ্যানেল এখন সচল।</span>';
          inputEl.value = '';
          setTimeout(() => location.reload(), 1500);
        } else {
          statusEl.innerHTML = '<span style="color: #ef4444;">❌ ' + (data.error || 'আপডেট ব্যর্থ হয়েছে!') + '</span>';
        }
      } catch (err) {
        statusEl.innerHTML = '<span style="color: #ef4444;">❌ নেটওয়ার্ক ত্রুটি: ' + err.message + '</span>';
      } finally {
        btn.disabled = false;
      }
    }

    function copyText(id) {
      const input = document.getElementById(id);
      input.select();
      navigator.clipboard.writeText(input.value);
      alert('লিংক সফলভাবে কপি হয়েছে!');
    }

    function copyDirect(text) {
      navigator.clipboard.writeText(text);
      alert('চ্যানেল লিংক কপি হয়েছে: ' + text);
    }

    function filterChannels() {
      const q = document.getElementById('search').value.toLowerCase();
      const cards = document.querySelectorAll('.channel-card');
      cards.forEach(c => {
        const name = c.getAttribute('data-name');
        const cat = c.getAttribute('data-cat');
        if (name.includes(q) || cat.includes(q)) {
          c.style.display = 'flex';
        } else {
          c.style.display = 'none';
        }
      });
    }
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" }
    });
  }
};
