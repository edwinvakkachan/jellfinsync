# Jellyfin Sync

A small Node.js service that asks a Jellyfin server to refresh its library. It sends the API key in the `Authorization` header using Jellyfin's MediaBrowser token format.

## Requirements

- Node.js 20 or newer
- A reachable Jellyfin server
- A Jellyfin API key with permission to refresh the library

## Configure

Copy `.env.sample` to `.env`, then set the server URL and API key:

```dotenv
JELLYFIN_URL=http://your-jellyfin-host:8096
JELLYFIN_API_KEY=your-api-key
```

Keep `.env` private. It is excluded from Git. The API key is read from the `JELLYFIN_API_KEY` environment variable and is never written to the logs.

## Run locally

```sh
npm install
npm start
```

The service lists the configured Jellyfin libraries and queues a recursive refresh for each library. It uses `FullRefresh` metadata and image modes with replacement disabled, so Jellyfin searches for missing metadata and images without replacing existing ones. Trickplay regeneration is disabled. Logs show each library's result and elapsed time. Timestamps use India Standard Time (`Asia/Kolkata`, UTC+05:30).

## Run with Docker Compose

Set `JELLYFIN_URL` and `JELLYFIN_API_KEY` in the environment used by Docker Compose, then run:

```sh
docker compose run --rm jellyfinsync
```

The Compose configuration connects to an external Docker network named `shared_network`, which must already exist.
