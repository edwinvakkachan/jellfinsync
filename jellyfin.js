
require("dotenv").config();

const axios = require("axios");

const JELLYFIN_URL = process.env.JELLYFIN_URL;
const JELLYFIN_API_KEY = process.env.JELLYFIN_API_KEY;

if (!JELLYFIN_URL || !JELLYFIN_API_KEY) {
  throw new Error(
    "Missing JELLYFIN_URL or JELLYFIN_API_KEY in .env"
  );
}

const jellyfin = axios.create({
  baseURL: JELLYFIN_URL.replace(/\/$/, ""),
  headers: {
    Authorization: `MediaBrowser Token="${JELLYFIN_API_KEY}"`,
  },
});

async function refreshJellyfinLibrary() {
  const { data: libraries } = await jellyfin.get("/Library/VirtualFolders");
  const refreshOptions = {
    Recursive: true,
    MetadataRefreshMode: "FullRefresh",
    ImageRefreshMode: "FullRefresh",
    ReplaceAllMetadata: false,
    ReplaceAllImages: false,
    RegenerateTrickplay: false,
  };

  const results = await Promise.all(
    libraries.map(async (library) => {
      const response = await jellyfin.post(
        `/Items/${encodeURIComponent(library.ItemId)}/Refresh`,
        null,
        { params: refreshOptions }
      );
      return { name: library.Name, status: response.status };
    })
  );

  return results;
}

module.exports = {
  refreshJellyfinLibrary,
};

