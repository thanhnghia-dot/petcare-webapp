import React from "react";

export default function PageContainer({ children }) {
  return (
    <div className="page-container" style={{ padding: "2rem", minHeight: "80vh" }}>
      {children}
    </div>
  );
}
