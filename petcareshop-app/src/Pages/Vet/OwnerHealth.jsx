import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OwnerHealth.css";

function OwnerHealthPage() {
  const ownerId = localStorage.getItem("userId");
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [records, setRecords] = useState([]);
  const [vets, setVets] = useState([]);
  const [newRecord, setNewRecord] = useState({
    type: "",
    description: "",
    date: "",
    veterinarian: null,
  });

  // Fetch pets
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/pets/owner/${ownerId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setPets(res.data);
        if (res.data.length > 0) setSelectedPet(res.data[0]);
      });
  }, [ownerId]);

  // Fetch vets
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/users/vets`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setVets(res.data);
        if (res.data.length > 0)
          setNewRecord((prev) => ({
            ...prev,
            veterinarian: { userId: res.data[0].userId },
          }));
      });
  }, []);

  // Fetch health records
  useEffect(() => {
    if (!selectedPet) return;
    axios
      .get(`http://localhost:8080/api/health-records/pet/${selectedPet.petId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => setRecords(res.data));
  }, [selectedPet]);

  const addRecord = () => {
    if (!newRecord.type || !newRecord.date || !newRecord.description || !newRecord.veterinarian) {
      return alert("Please fill all fields");
    }

    axios
      .post(
        `http://localhost:8080/api/health-records/pet/${selectedPet.petId}`,
        newRecord,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      )
      .then((res) => {
        setRecords([res.data, ...records]);
        setNewRecord({
          type: "",
          description: "",
          date: "",
          veterinarian: vets.length > 0 ? { userId: vets[0].userId } : null,
        });
      });
  };

  return (
    <div className="owner-health-page">
      <h2>Health Records - {selectedPet?.name || "Loading..."}</h2>

      <div className="select-pet">
        <label>Choose Pet:</label>
        <select
          value={selectedPet?.petId || ""}
          onChange={(e) =>
            setSelectedPet(pets.find((p) => p.petId === Number(e.target.value)))
          }
        >
          {pets.map((p) => (
            <option key={p.petId} value={p.petId}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="add-record-form">
        <h3>Add New Record</h3>
        <div className="form-row">
          <label>Date:</label>
          <input
            type="date"
            value={newRecord.date}
            onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
          />
        </div>

        <div className="form-row">
          <label>Type:</label>
          <select
            value={newRecord.type}
            onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })}
          >
            <option value="">Select Type</option>
            <option value="Vaccination">Vaccination</option>
            <option value="Allergy">Allergy</option>
            <option value="Treatment">Treatment</option>
          </select>
        </div>

        <div className="form-row">
          <label>Description:</label>
          <textarea
            placeholder="Description"
            value={newRecord.description}
            onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
          />
        </div>

        <div className="form-row">
          <label>Veterinarian:</label>
          <select
            value={newRecord.veterinarian?.userId || ""}
            onChange={(e) =>
              setNewRecord({ ...newRecord, veterinarian: { userId: Number(e.target.value) } })
            }
          >
            {vets.map((v) => (
              <option key={v.userId} value={v.userId}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-add" onClick={addRecord}>
          Add Record
        </button>
      </div>

      <div className="records-list">
        {records.length === 0 && <p>No health records yet.</p>}
        {records.map((r) => (
          <div key={r.recordId} className="record-item">
            <div className="record-header">
              <span className={`record-type ${r.type.toLowerCase()}`}>{r.type}</span>
              <span className="record-date">{r.date}</span>
              <span className="record-vet">{r.veterinarian?.name || "Unknown"}</span>
            </div>
            <p className="record-desc">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OwnerHealthPage;
