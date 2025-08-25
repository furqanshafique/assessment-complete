# Stats Caching Implementation

## Overview

The `/api/stats` endpoint now implements intelligent caching to avoid recalculating statistics on every request.

## How It Works

### 1. **Cache Storage**

- Stats are cached in memory with file modification time tracking
- Cache is stored in `src/utils/cache.js` for shared access

### 2. **Cache Validation**

- Before serving cached data, the system checks if the data file has been modified
- Uses file modification time (`mtime`) to detect changes
- If file hasn't changed, serves cached data instantly

### 3. **Cache Invalidation**

- Cache is automatically invalidated when:
  - New items are added via `POST /api/items`
  - Manual cache clear via `POST /api/stats/clear-cache`
  - File modification time changes

### 4. **Enhanced Statistics**

The cached stats now include:

- `total`: Total number of items
- `averagePrice`: Average price across all items
- `categories`: Number of unique categories
- `priceRange`: Min and max prices
- `categoryBreakdown`: Count of items per category
- `priceDistribution`: Items grouped by price ranges (low/medium/high)

## API Endpoints

### `GET /api/stats`

- Returns cached stats if valid
- Recalculates and caches if data has changed
- Response includes `_cache: "hit"` or `_cache: "miss"` indicator

### `POST /api/stats/clear-cache`

- Manually clears the cache
- Useful for testing or forcing recalculation

## Performance Benefits

- **First Request**: Calculates stats (slower)
- **Subsequent Requests**: Served from cache (instant)
- **After Data Changes**: Automatically recalculates and caches

## Testing the Cache

1. Make multiple requests to `GET /api/stats`
2. First request will show `_cache: "miss"` and calculation time
3. Subsequent requests will show `_cache: "hit"` and instant response
4. Add a new item via `POST /api/items` to see cache invalidation
5. Next stats request will recalculate due to file change
