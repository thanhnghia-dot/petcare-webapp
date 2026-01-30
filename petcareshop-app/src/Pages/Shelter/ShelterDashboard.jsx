import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./ShelterDashboard.css";

export default function ShelterDashboard() {
  return (
    <PageContainer>
      <h1 className="shelter-dashboard-title">Dashboard - Trại cứu hộ</h1>
      <div className="shelter-dashboard-grid">
        <div className="shelter-dashboard-card">
          <div className="shelter-dashboard-label">Số thú</div>
          <div className="shelter-dashboard-value">24</div>
        </div>
        <div className="shelter-dashboard-card">
          <div className="shelter-dashboard-label">Đơn chờ</div>
          <div className="shelter-dashboard-value">3</div>
        </div>
        <div className="shelter-dashboard-card">
          <div className="shelter-dashboard-label">Đã nhận nuôi</div>
          <div className="shelter-dashboard-value">15</div>
        </div>
      </div>
    </PageContainer>
  );
}
