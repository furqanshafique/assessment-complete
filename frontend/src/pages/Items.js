import React, { useEffect, useRef, useState, useCallback } from "react";
import { useData } from "../state/DataContext";
import { Link } from "react-router-dom";
import VirtualizedItems from "../components/VirtualizedItems";
import EnhancedItems from "../components/EnhancedItems";
import EnhancedSearch from "../components/EnhancedSearch";
import EnhancedPagination from "../components/EnhancedPagination";

function Items() {
  const { items, pagination, loading, fetchItems } = useData();
  const isMounted = useRef(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const searchTimeoutRef = useRef(null);
  const [useVirtualization, setUseVirtualization] = useState(false);

  // Debounced search effect
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1); // Reset to first page when search changes
    }, 500); // 500ms delay

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm]);

  useEffect(() => {
    // Set mounted flag to true
    isMounted.current = true;

    // Fetch items with current page and debounced search
    fetchItems(isMounted, currentPage, 50, debouncedSearchTerm);

    // Cleanup function to set mounted flag to false
    return () => {
      isMounted.current = false;
    };
  }, [fetchItems, currentPage, debouncedSearchTerm]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div
      style={{
        backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideInFromTop {
            from {
              opacity: 0;
              transform: translateY(-30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
        {/* Enhanced Search Component */}
        <EnhancedSearch
          searchTerm={searchTerm}
          onSearchChange={handleSearchInputChange}
          loading={loading}
          useVirtualization={useVirtualization}
          onToggleVirtualization={() =>
            setUseVirtualization(!useVirtualization)
          }
          totalResults={pagination.totalItems}
        />

        {/* Enhanced Items List */}
        {useVirtualization ? (
          <VirtualizedItems
            items={items}
            loading={loading}
            searchTerm={searchTerm}
          />
        ) : (
          <EnhancedItems
            items={items}
            loading={loading}
            searchTerm={searchTerm}
          />
        )}

        {/* Enhanced Pagination */}
        <EnhancedPagination
          pagination={pagination}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default Items;
