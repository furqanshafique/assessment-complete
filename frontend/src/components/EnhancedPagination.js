import React from "react";

const EnhancedPagination = ({
  pagination,
  currentPage,
  onPageChange,
  loading,
}) => {
  const { totalPages, totalItems, itemsPerPage } = pagination;

  if (totalPages <= 1) return null;

  // Calculate page range for display
  const getPageRange = () => {
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const pageRange = getPageRange();

  const PaginationButton = ({
    children,
    onClick,
    disabled,
    active,
    variant = "default",
  }) => {
    const baseStyles = {
      padding: "0.75rem 1rem",
      fontSize: "0.875rem",
      fontWeight: "600",
      border: "none",
      borderRadius: "8px",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",
      minWidth: "44px",
      height: "44px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: disabled ? 0.5 : 1,
    };

    let buttonStyles = { ...baseStyles };

    if (variant === "active") {
      buttonStyles = {
        ...buttonStyles,
        background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
        color: "white",
        boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
        transform: "translateY(0)",
      };
    } else if (variant === "default") {
      buttonStyles = {
        ...buttonStyles,
        backgroundColor: "white",
        color: "#374151",
        border: "2px solid #e5e7eb",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      };
    }

    return (
      <button
        style={buttonStyles}
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={(e) => {
          if (!disabled && variant !== "active") {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.1)";
            e.target.style.borderColor = "#3b82f6";
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled && variant !== "active") {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.05)";
            e.target.style.borderColor = "#e5e7eb";
          }
        }}
        onMouseDown={(e) => {
          if (!disabled) {
            e.target.style.transform = "translateY(0) scale(0.98)";
          }
        }}
        onMouseUp={(e) => {
          if (!disabled && variant !== "active") {
            e.target.style.transform = "translateY(-2px)";
          }
        }}
      >
        {children}
      </button>
    );
  };

  return (
    <div
      style={{
        marginTop: "3rem",
        padding: "2rem",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #e5e7eb",
      }}
    >
      {/* Pagination Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
            color: "#6b7280",
          }}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
            />
          </svg>
          <span>
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
            color: "#6b7280",
          }}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <span>
            <strong>{totalItems.toLocaleString()}</strong> total items
          </span>
        </div>

        {loading && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#3b82f6",
              fontSize: "0.875rem",
            }}
          >
            <div
              style={{
                width: "16px",
                height: "16px",
                border: "2px solid #e5e7eb",
                borderTop: "2px solid #3b82f6",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
            <span>Loading...</span>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        {/* Previous Button */}
        <PaginationButton
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </PaginationButton>

        {/* Page Numbers */}
        {pageRange.map((page, index) => (
          <React.Fragment key={index}>
            {page === "..." ? (
              <span
                style={{
                  padding: "0.75rem 0.5rem",
                  color: "#9ca3af",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                }}
              >
                ...
              </span>
            ) : (
              <PaginationButton
                onClick={() => onPageChange(page)}
                disabled={loading}
                active={page === currentPage}
                variant={page === currentPage ? "active" : "default"}
              >
                {page}
              </PaginationButton>
            )}
          </React.Fragment>
        ))}

        {/* Next Button */}
        <PaginationButton
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </PaginationButton>
      </div>
    </div>
  );
};

export default EnhancedPagination;
