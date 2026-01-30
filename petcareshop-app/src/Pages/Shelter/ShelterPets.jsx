import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./ShelterPets.css";

export default function ShelterPets() {
  return (
    <PageContainer>
      <div className="shelter-header">
        <h1 className="shelter-title">Quản lý thú nhận nuôi</h1>
        <button className="shelter-btn add">Thêm thú</button>
      </div>
      <div className="shelter-pet-grid">
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className="shelter-pet-card">
            <div className="shelter-pet-img" />
            <div className="shelter-pet-info">
              <div>
                <h3 className="shelter-pet-name">Pet {i+1}</h3>
                <div className="shelter-pet-status">Tình trạng: Sẵn sàng</div>
              </div>
              <div className="shelter-pet-actions">
                <button className="shelter-btn update">Cập nhật</button>
                <button className="shelter-btn delete">Xóa</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
