# mLoad

A small self-hosted web app for downloading public videos. Paste a link, see the formats the source offers (resolutions and audio-only), pick one, and the file streams straight to your browser.

It is a Next.js front end over an Express API that wraps [yt-dlp](https://github.com/yt-dlp/yt-dlp) through `youtube-dl-exec`. There is no database, no accounts and no queue. Nothing is stored on the server: the download is piped from yt-dlp to the response as it arrives.

## What it handles

- Title, thumbnail, duration and uploader for a pasted URL.
- A trimmed format list: one entry per resolution and container, plus audio-only options, labelled 360p to 4K.
- Streaming downloads with a clean filename. If you close the tab, the yt-dlp process is killed.
- YouTube, Instagram, X, TikTok, Facebook, Vimeo and Dailymotion links.

## Run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/ayanoglunorth/mLoad.git
cd mLoad
npm run install:all
npm start
```

The interface is on `http://localhost:3000` and the API on `http://localhost:3001`. Set `CORS_ORIGIN` and `PORT` for the API if you serve it elsewhere. `npm run start:backend` and `npm run start:frontend` start each half on its own, and `npm test` inside `backend/` runs the URL-validation tests.

## Layout

```text
backend/
  server.js         Express app
  lib/url.js        allowed-host and format-id checks
  routes/info.js    metadata and format list
  routes/download.js  streaming download
frontend/           Next.js interface
```

## Before you expose it

The API only accepts links whose host is one of the supported domains or a subdomain of one, over http or https, and it restricts `format_id` to plain identifiers. That blocks look-alike hosts and internal addresses, but it is not a full abuse defence. There is no rate limit and no authentication. Run it on your own machine or behind something that provides both.

Download only what you have the right to download. mLoad is independent of the platforms it supports.

## License

[MIT](LICENSE)
