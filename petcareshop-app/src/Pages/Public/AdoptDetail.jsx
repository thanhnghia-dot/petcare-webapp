import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./AdoptDetail.css";

export default function AdoptDetail() {
  return (
    <PageContainer>
      <div className="adopt-detail">
        <div className="adopt-main">
          <div className="pet-image" />
          <h2>Tên thú cưng</h2>
          <p>Mô tả chi tiết về lịch sử, tình trạng y tế và tính cách...</p>
        </div>
        <aside className="adopt-aside">
          <p>Thông tin nhanh</p>
          <ul>
            <li>Tuổi: 4 tháng</li>
            <li>Giống: Labrador</li>
            <li>Tình trạng: Tiêm phòng đầy đủ</li>
          </ul>
          <button>Đăng ký nhận nuôi</button>
        </aside>
      </div>
    </PageContainer>
  );
}
