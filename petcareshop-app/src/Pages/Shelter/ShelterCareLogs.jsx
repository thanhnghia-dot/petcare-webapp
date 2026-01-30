import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./ShelterCareLogs.css";

export default function ShelterCareLogs() {
  const logs = [
    { id: 1, pet: "Pet 1", action: "Cho ăn", date: "2025-09-01" },
    { id: 2, pet: "Pet 2", action: "Tiêm vaccine", date: "2025-09-02" },
  ];

  return (
    <PageContainer>
      <h1 className="shelter-care-title">Nhật ký chăm sóc</h1>
      <div className="shelter-care-list">
        {logs.map((l) => (
          <div key={l.id} className="shelter-care-card">
            <div className="shelter-care-header">
              {l.pet} <span className="shelter-care-date">• {l.date}</span>
            </div>
            <div className="shelter-care-action">{l.action}</div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
