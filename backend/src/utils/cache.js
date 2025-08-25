// Cache utility for stats
let statsCache = null;
let lastFileModTime = null;

// Function to invalidate stats cache
function invalidateStatsCache() {
  statsCache = null;
  lastFileModTime = null;
  console.log("🗑️ Stats cache invalidated");
}

// Function to get cache state
function getStatsCache() {
  return { statsCache, lastFileModTime };
}

// Function to set cache state
function setStatsCache(cache, modTime) {
  statsCache = cache;
  lastFileModTime = modTime;
}

module.exports = {
  invalidateStatsCache,
  getStatsCache,
  setStatsCache,
};
