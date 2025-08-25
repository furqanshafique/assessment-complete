import React from "react";
import { Link } from "react-router-dom";

const EnhancedItems = ({ items, loading, searchTerm }) => {
  // Enhanced loading animation with skeleton
  const LoadingSkeleton = () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "1rem",
      }}
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #e5e7eb",
            padding: "1.5rem",
            height: "160px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Skeleton animation */}
          <div
            style={{
              width: "60%",
              height: "20px",
              backgroundColor: "#f3f4f6",
              borderRadius: "4px",
              marginBottom: "12px",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          />
          <div
            style={{
              width: "40%",
              height: "16px",
              backgroundColor: "#f3f4f6",
              borderRadius: "4px",
              marginBottom: "16px",
              animation: "pulse 1.5s ease-in-out infinite 0.2s",
            }}
          />
          <div
            style={{
              width: "30%",
              height: "24px",
              backgroundColor: "#f3f4f6",
              borderRadius: "4px",
              animation: "pulse 1.5s ease-in-out infinite 0.4s",
            }}
          />
        </div>
      ))}
    </div>
  );

  // Enhanced empty state
  const EmptyState = () => (
    <div
      style={{
        textAlign: "center",
        padding: "4rem 2rem",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          margin: "0 auto 1.5rem",
          backgroundColor: "#f8fafc",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "bounce 2s infinite",
        }}
      >
        <svg
          width="40"
          height="40"
          fill="none"
          stroke="#9ca3af"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
          />
        </svg>
      </div>
      <h3
        style={{
          fontSize: "1.5rem",
          fontWeight: "600",
          color: "#374151",
          marginBottom: "0.5rem",
        }}
      >
        No items found
      </h3>
      <p
        style={{
          color: "#6b7280",
          fontSize: "1rem",
          marginBottom: "1rem",
        }}
      >
        {searchTerm
          ? `No results for "${searchTerm}"`
          : "Try adjusting your search terms"}
      </p>
      {searchTerm && (
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "0.875rem",
            fontWeight: "500",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#2563eb";
            e.target.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "#3b82f6";
            e.target.style.transform = "translateY(0)";
          }}
        >
          Clear Search
        </button>
      )}
    </div>
  );

  // Enhanced item card with better animations
  const ItemCard = ({ item, index }) => (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #e5e7eb",
        padding: "1.5rem",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: "translateY(0)",
        opacity: 0,
        animation: `slideInUp 0.6s ease-out ${index * 0.1}s forwards`,
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "translateY(-8px) scale(1.02)";
        e.target.style.boxShadow = "0 20px 25px rgba(0, 0, 0, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "translateY(0) scale(1)";
        e.target.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.05)";
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.location.href = `/items/${item.id}`;
        }
      }}
    >
      <Link
        to={`/items/${item.id}`}
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "block",
          pointerEvents: "none",
        }}
      >
        {/* Category badge with gradient */}
        <div style={{ marginBottom: "1rem" }}>
          <span
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "#1f2937",
            marginBottom: "0.75rem",
            lineHeight: "1.4",
          }}
        >
          {item.name}
        </h3>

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
              fontSize: "1.5rem",
              fontWeight: "800",
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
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
  );

  if (loading && items.length === 0) {
    return <LoadingSkeleton />;
  }

  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div style={{ position: "relative" }}>
      {/* CSS Animations */}
      <style>
        {`
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
          
          @keyframes bounce {
            0%, 20%, 53%, 80%, 100% {
              transform: translate3d(0,0,0);
            }
            40%, 43% {
              transform: translate3d(0, -30px, 0);
            }
            70% {
              transform: translate3d(0, -15px, 0);
            }
            90% {
              transform: translate3d(0, -4px, 0);
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}
      </style>

      {/* Items grid with enhanced layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
          animation: "fadeIn 0.6s ease-out",
        }}
      >
        {items.map((item, index) => (
          <ItemCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
};

export default EnhancedItems;
