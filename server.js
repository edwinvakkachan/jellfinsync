const useColors = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const colors = {
  cyan: "\u001b[36m",
  green: "\u001b[32m",
  red: "\u001b[31m",
  dim: "\u001b[2m",
  reset: "\u001b[0m",
};

function colorize(color, value) {
  return useColors ? `${colors[color]}${value}${colors.reset}` : value;
}

function log(icon, label, message, color = "dim") {
  const timestamp = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
  console.log(
    `${colorize("dim", `${timestamp} IST`)}  ${colorize(color, icon)}  ${colorize(color, label.padEnd(8))} ${message}`
  );
}

async function main() {
  const startedAt = Date.now();
  log("✦", "Jellyfin", "Starting library refresh", "cyan");
  log("›", "Request", "Refresh libraries recursively (missing metadata)");

  const { refreshJellyfinLibrary } = require("./jellyfin");
  const results = await refreshJellyfinLibrary();
  const duration = ((Date.now() - startedAt) / 1000).toFixed(2);
  log("✓", "Complete", `Refresh queued for ${results.length} libraries · ${duration}s`, "green");
  for (const result of results) {
    log("·", "Library", `${result.name} (HTTP ${result.status})`);
  }
}

main().catch((error) => {
  const status = error.response?.status;
  const reason = status
    ? `Jellyfin returned HTTP ${status}${error.response.statusText ? ` ${error.response.statusText}` : ""}`
    : error.message || "An unexpected error occurred";

  log("✕", "Failed", reason, "red");
  process.exitCode = 1;
});
