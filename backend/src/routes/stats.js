const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const DATA_PATH = path.join(__dirname, "../../../data/items.json");
const { getStatsCache, setStatsCache } = require("../utils/cache");

// Function to calculate stats
function calculateStats(items) {
  // Simulate heavy computation with a small delay
  const start = Date.now();

  const stats = {
    total: items.length,
    averagePrice:
      items.length > 0
        ? items.reduce((acc, cur) => acc + cur.price, 0) / items.length
        : 0,
    // Additional useful stats
    categories: [...new Set(items.map((item) => item.category))].length,
    priceRange: {
      min: items.length > 0 ? Math.min(...items.map((item) => item.price)) : 0,
      max: items.length > 0 ? Math.max(...items.map((item) => item.price)) : 0,
    },
    // Category breakdown
    categoryBreakdown: items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {}),
    // Price distribution
    priceDistribution: {
      low: items.filter((item) => item.price < 100).length,
      medium: items.filter((item) => item.price >= 100 && item.price < 500)
        .length,
      high: items.filter((item) => item.price >= 500).length,
    },
  };

  const computationTime = Date.now() - start;
  console.log(`⏱️ Stats calculation took ${computationTime}ms`);

  return stats;
}

// Function to check if cache is valid
async function isCacheValid() {
  try {
    const stats = await fs.promises.stat(DATA_PATH);
    const { lastFileModTime } = getStatsCache();
    return lastFileModTime && stats.mtime.getTime() === lastFileModTime;
  } catch (error) {
    return false;
  }
}

// Function to update cache
async function updateCache() {
  try {
    const raw = await fs.promises.readFile(DATA_PATH, "utf8");
    const items = JSON.parse(raw);

    // Update cache and file modification time
    const newStatsCache = calculateStats(items);
    const stats = await fs.promises.stat(DATA_PATH);
    const newLastFileModTime = stats.mtime.getTime();

    setStatsCache(newStatsCache, newLastFileModTime);

    return newStatsCache;
  } catch (error) {
    throw error;
  }
}

// GET /api/stats
router.get("/", async (req, res, next) => {
  try {
    const { statsCache } = getStatsCache();

    // Check if cache is valid
    if (statsCache && (await isCacheValid())) {
      console.log("📊 Stats served from cache");
      return res.json({
        ...statsCache,
        _cache: "hit",
      });
    }

    // Cache is invalid or doesn't exist, recalculate
    console.log("🔄 Recalculating stats (cache miss)");
    const stats = await updateCache();
    res.json({
      ...stats,
      _cache: "miss",
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/stats/clear-cache (for testing)
router.post("/clear-cache", (req, res) => {
  const { invalidateStatsCache } = require("../utils/cache");
  invalidateStatsCache();
  res.json({ message: "Cache cleared successfully" });
});

module.exports = router;
