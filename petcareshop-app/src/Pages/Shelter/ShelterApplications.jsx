import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./ShelterApplications.css";

export default function ShelterApplications() {
  const apps = [
    { id: 1, name: "Nguyễn A", pet: "Pet 1", status: "Chờ" },
    { id: 2, name: "Trần B", pet: "Pet 2", status: "Đã phê duyệt" },
  ];

  return (
    <PageContainer>
      <h1 className="shelter-app-title">Đơn xin nhận nuôi</h1>
      <div className="shelter-app-table-wrapper">
        <table className="shelter-app-table">
          <thead>
            <tr>
              <th>Người</th>
              <th>Pet</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{a.pet}</td>
                <td>{a.status}</td>
                <td>
                  <button className="shelter-app-btn">Xem</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageContainer>
  );
}
