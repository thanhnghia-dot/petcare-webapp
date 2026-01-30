import React, { useState, useEffect } from "react";
import axios from "axios";
import './HealthRecordsTab.css';

export default function HealthRecordsTab({ vet, petOwners }) {
  const token = localStorage.getItem("token");
  const [selectedPet, setSelectedPet] = useState(null);
  const [records, setRecords] = useState([]);
  const [healthRecordModal, setHealthRecordModal] = useState(null);
  const [healthRecordInput, setHealthRecordInput] = useState({
    description: "",
    diagnosis: "",
    treatment: "",
    type: "General",
    date: new Date().toISOString().split("T")[0]
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Fetch records khi chọn pet ---
  useEffect(() => {
    if (!selectedPet) return;
    axios.get(`http://localhost:8080/api/health-records/pet/${selectedPet.petId}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setRecords(res.data))
      .catch(console.log);
  }, [selectedPet, token]);

  const handleModalChange = (field, value) => {
    setHealthRecordInput(prev => ({ ...prev, [field]: value }));
  };

  const handleAdd = pet => {
    setSelectedPet(pet);
    setHealthRecordInput({
      description: "",
      diagnosis: "",
      treatment: "",
      type: "General",
      date: new Date().toISOString().split("T")[0]
    });
    setHealthRecordModal(null);
    setIsModalOpen(true);
  };

  const handleEdit = record => {
    setHealthRecordModal(record);
    setHealthRecordInput({
      description: record.description || "",
      diagnosis: record.diagnosis || "",
      treatment: record.treatment || "",
      type: record.type || "General",
      date: record.date || new Date().toISOString().split("T")[0]
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!selectedPet) return;
    const { description, diagnosis, treatment } = healthRecordInput;
    if (!description.trim() || !diagnosis.trim() || !treatment.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const apiUrl = healthRecordModal
      ? `http://localhost:8080/api/health-records/${healthRecordModal.recordId}/edit`
      : `http://localhost:8080/api/health-records/pet/${selectedPet.petId}/add?vetId=${vet.vetId}`;
    const method = healthRecordModal ? "put" : "post";

    axios({
      method,
      url: apiUrl,
      headers: { Authorization: `Bearer ${token}` },
      data: healthRecordInput
    }).then(() => {
      axios.get(`http://localhost:8080/api/health-records/pet/${selectedPet.petId}`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setRecords(res.data));

      setIsModalOpen(false);
      setHealthRecordModal(null);
    }).catch(err => {
      console.log(err);
      alert("Failed to save health record");
    });
  };

  const handleDelete = recordId => {
    axios.delete(`http://localhost:8080/api/health-records/${recordId}/delete`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => {
      setRecords(prev => prev.filter(r => r.recordId !== recordId));
    }).catch(console.log);
  };

  return (
    <div className="health-records-container">
      <h2 className="section-title">Health Records</h2>

      {/* Danh sách pets */}
      <div className="pets-grid">
        {petOwners.flatMap(owner => owner.pets.map(pet => (
          <div
            key={pet.petId}
            className={`pet-card ${selectedPet?.petId === pet.petId ? "active" : ""}`}
            onClick={() => setSelectedPet(pet)}
          >
            <div className="pet-avatar">{pet.name[0]}</div>
            <div className="pet-info">
              <h4>{pet.name}</h4>
              <p>{pet.species} - Owner: {owner.name}</p>
            </div>
            <button className="btn-add-record" onClick={(e) => { e.stopPropagation(); handleAdd(pet); }}>
              + Add Record
            </button>
          </div>
        )))}
      </div>

      {/* Records table */}
      {selectedPet && (
        <div className="records-section">
          <h3>Records for {selectedPet.name}</h3>
          <table className="records-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Diagnosis</th>
                <th>Treatment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr><td colSpan="5">No records yet</td></tr>
              ) : (
                records.map(r => (
                  <tr key={r.recordId}>
                    <td>{r.type}</td>
                    <td>{r.description}</td>
                    <td>{r.diagnosis}</td>
                    <td>{r.treatment}</td>
                    <td>
                      <button className="btn-edit" onClick={() => handleEdit(r)}>Edit</button>
                      <button className="btn-delete" onClick={() => handleDelete(r.recordId)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
     {/* Modal */}
{isModalOpen && selectedPet && (
  <div className="modal-overlay1">
    <div className="modal-content1">
      <div className="modal-header1">
        <h3>{healthRecordModal ? "Edit Health Record" : "Add Health Record"} - {selectedPet.name}</h3>
        <button className="modal-close1" onClick={() => setIsModalOpen(false)}>×</button>
      </div>

      <div className="modal-form1">
        <div className="form-group1">
          <label>Type</label>
          <select 
            value={healthRecordInput.type} 
            onChange={e => handleModalChange("type", e.target.value)}
          >
            <option value="General">General</option>
            <option value="Vaccination">Vaccination</option>
            <option value="Allergy">Allergy</option>
          </select>
        </div>

        <div className="form-group1">
          <label>Date</label>
          <input 
            type="date" 
            value={healthRecordInput.date} 
            onChange={e => handleModalChange("date", e.target.value)} 
          />
        </div>

        <div className="form-group1">
          <label>Description</label>
          <textarea 
            value={healthRecordInput.description} 
            onChange={e => handleModalChange("description", e.target.value)} 
          />
        </div>

        <div className="form-group1">
          <label>Diagnosis</label>
          <textarea 
            value={healthRecordInput.diagnosis} 
            onChange={e => handleModalChange("diagnosis", e.target.value)} 
          />
        </div>

        <div className="form-group1">
          <label>Treatment</label>
          <textarea 
            value={healthRecordInput.treatment} 
            onChange={e => handleModalChange("treatment", e.target.value)} 
          />
        </div>

        <div className="modal-actions1">
          <button className="btn-cancel1" onClick={() => setIsModalOpen(false)}>Cancel</button>
          <button className="btn-save1" onClick={handleSave}>
            {healthRecordModal ? "Save Changes" : "Add Record"}
          </button>
        </div>
      </div>
    </div>
  </div>
)}


    </div>
  );
}
