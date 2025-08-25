import React from "react";
import { FixedSizeList as List } from "react-window";
import { Link } from "react-router-dom";

const VirtualizedItems = ({ items, loading, searchTerm }) => {
  // Item height for virtualization
  const ITEM_HEIGHT = 140;
  const LIST_HEIGHT = 600;

  // Row renderer for react-window
  const Row = ({ index, style }) => {
    const item = items[index];

    if (!item) return null;

    return (
      <div style={style}>
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
            border: "1px solid #e5e7eb",
            padding: "1.25rem",
            margin: "0.75rem 1rem",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            height: "120px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-4px) scale(1.02)";
            e.target.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0) scale(1)";
            e.target.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.05)";
          }}
        >
          <Link
            to={"/items/" + item.id}
            style={{
              textDecoration: "none",
              color: "inherit",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pointerEvents: "none",
            }}
          >
            <div>
              {/* Category badge with gradient */}
              <div style={{ marginBottom: "0.75rem" }}>
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    padding: "0.375rem 0.75rem",
                    borderRadius: "20px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    boxShadow: "0 2px 4px rgba(102, 126, 234, 0.3)",
                  }}
                >
                  {item.category}
                </span>
              </div>

              {/* Item name with better typography */}
              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: "700",
                  color: "#1f2937",
                  marginBottom: "0.75rem",
                  lineHeight: "1.4",
                }}
              >
                {item.name}
              </h3>
            </div>

            {/* Price with enhanced styling */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "auto",
              }}
            >
              <div
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "800",
                  background:
                    "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ${item.price.toLocaleString()}
              </div>
            </div>
          </Link>
        </div>
      </div>
    );
  };

  if (loading && items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "3rem 0" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            border: "3px solid #e5e7eb",
            borderTop: "3px solid #3b82f6",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 1rem",
          }}
        />
        <p style={{ color: "#6b7280", fontSize: "1.125rem" }}>
          Loading items...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "3rem 0" }}>
        <div style={{ color: "#9ca3af", marginBottom: "1rem" }}>
          <svg
            width="48"
            height="48"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ margin: "0 auto" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
            />
          </svg>
        </div>
        <p
          style={{
            color: "#6b7280",
            fontSize: "1.125rem",
            marginBottom: "0.5rem",
          }}
        >
          No items found
        </p>
        {searchTerm && (
          <p style={{ color: "#9ca3af" }}>Try adjusting your search terms</p>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        height: LIST_HEIGHT,
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        backgroundColor: "#f9fafb",
        overflow: "hidden",
      }}
    >
      <List
        height={LIST_HEIGHT}
        itemCount={items.length}
        itemSize={ITEM_HEIGHT}
        width="100%"
        style={{
          backgroundColor: "transparent",
        }}
      >
        {Row}
      </List>
    </div>
  );
};

export default VirtualizedItems;
