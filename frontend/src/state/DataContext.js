import React, { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(
    async (isMounted, page = 1, limit = 10, search = "") => {
      try {
        setLoading(true);

        // Build query parameters
        const params = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
        });

        if (search) {
          params.append("q", search);
        }

        const res = await fetch(`http://localhost:4001/api/items?${params}`);
        const json = await res.json();

        // Only update state if component is still mounted
        if (isMounted.current) {
          setItems(json.items);
          setPagination(json.pagination);
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
      }
    },
    []
  );

  return (
    <DataContext.Provider value={{ items, pagination, loading, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
