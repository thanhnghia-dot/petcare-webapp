import React, { useEffect, useState, useCallback } from "react";
import { FaCalendarAlt, FaBookMedical, FaSignOutAlt, FaArrowLeft, FaUserMd, FaEdit, FaSave } from "react-icons/fa";
import axios from "axios";
import './VetDashboard.css';
import HealthRecordsTab from "./HealthRecordsTab";
export default function VetDashboard() {
  const [vet, setVet] = useState(null);
  const [petOwners, setPetOwners] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [editingProfile, setEditingProfile] = useState(false);
  const [formData, setFormData] = useState({});
  const [activeTab, setActiveTab] = useState("overview");
  const [message, setMessage] = useState("");
  
  const [modalAppt, setModalAppt] = useState(null);
  const [modalInput, setModalInput] = useState({diagnosis:"", treatment:"", prescription:""});
  
  const token = localStorage.getItem("token");

  // --- Fetch current vet ---
  useEffect(() => {
    if (!token) return;
    axios.get("http://localhost:8080/api/vets", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const email = payload.sub;
        const currentVet = res.data.find(v => v.user?.email === email);
        if (currentVet) {
          setVet(currentVet);
          setFormData({
            name: currentVet.user.name || "",
            phone: currentVet.phone || "",
            specialty: currentVet.specialty || "",
            certificate: currentVet.certificate || "",
            workingHours: currentVet.workingHours || ""
          });
        }
      })
      .catch(console.log);
  }, [token]);

  // --- Fetch pet owners ---
  useEffect(() => {
    if (!token) return;
    axios.get("http://localhost:8080/api/vets/pet-owners", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setPetOwners(res.data))
      .catch(console.log);
  }, [token]);

  // --- Fetch appointments ---
  const fetchAppointments = useCallback(() => {
    if (!vet) return;
    axios.get(`http://localhost:8080/api/appointments?vetsId=${vet.vetId}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setAppointments(res.data))
      .catch(console.log);
  }, [vet, token]);

  useEffect(() => { fetchAppointments(); }, [fetchAppointments]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const handleEditToggle = () => setEditingProfile(prev => !prev);
  const handleProfileChange = e => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSaveProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:8080/api/vets/${vet.vetId}/profile`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVet(res.data);
      setMessage("Profile updated successfully!");
      setEditingProfile(false);
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile!");
    }
  };

  if (!vet) return <div className="vet-dashboard">Loading...</div>;

  // --- Appointments actions ---
  const handleAccept = apptId => {
    setAppointments(prev => prev.map(a => a.appointmentId === apptId ? {...a, status:"CONFIRMED"} : a));
    axios.put(`http://localhost:8080/api/vets/appointments/${apptId}/status?status=CONFIRMED`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    }).catch(console.log);
  };

  const handleReject = apptId => {
    setAppointments(prev => prev.map(a => a.appointmentId === apptId ? {...a, status:"CANCELLED"} : a));
    axios.put(`http://localhost:8080/api/vets/appointments/${apptId}/status?status=CANCELLED`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    }).catch(console.log);
  };

  const handleOpenNotes = appt => {
    setModalAppt(appt);
    setModalInput({
      diagnosis: appt.diagnosis || "",
      treatment: appt.treatment || "",
      prescription: appt.prescription || ""
    });
  };

  const handleModalChange = (field, value) => {
    setModalInput(prev => ({ ...prev, [field]: value }));
  };

const handleSaveNotes = () => {
  setAppointments(prev => prev.map(a => a.appointmentId === modalAppt.appointmentId
    ? {...a, ...modalInput}  // chỉ update notes, giữ nguyên status
    : a
  ));

  axios.put(`http://localhost:8080/api/vets/appointments/${modalAppt.appointmentId}/notes`, {}, {
    params: modalInput,
    headers: { Authorization: `Bearer ${token}` }
  }).catch(console.log);

  setModalAppt(null);
};


  // --- Appointment row memoized ---
  const AppointmentRow = React.memo(({ appt }) => {
  const [editingNotes, setEditingNotes] = useState(false);

  const handleEditClick = () => {
    setEditingNotes(true);
    setModalAppt(appt);
    setModalInput({
      diagnosis: appt.diagnosis || "",
      treatment: appt.treatment || "",
      prescription: appt.prescription || ""
    });
  };

  const handleComplete = async () => {
    try {
      await axios.put(
        `http://localhost:8080/api/vets/appointments/${appt.appointmentId}/status?status=COMPLETED`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(prev =>
        prev.map(a =>
          a.appointmentId === appt.appointmentId ? { ...a, status: "COMPLETED" } : a
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <tr>
      <td>{appt.petName}</td>
      <td>{appt.vetName}</td>
      <td>{new Date(appt.dateTime).toLocaleString()}</td>
      <td>{appt.status}</td>
      <td>{appt.diagnosis}</td>
      <td>{appt.treatment}</td>
      <td>{appt.prescription}</td>
      <td>
        {appt.status === "PENDING" && (
          <>
            <button onClick={() => handleAccept(appt.appointmentId)}>Accept</button>
            <button onClick={() => handleReject(appt.appointmentId)}>Reject</button>
          </>
        )}

        {appt.status === "CONFIRMED" && !appt.diagnosis && (
          <button onClick={handleEditClick}>Add Notes</button>
        )}

        {appt.status === "CONFIRMED" && appt.diagnosis && (
          <>
            <button onClick={handleEditClick}>Edit Notes</button>
            <button onClick={handleComplete}>Completed</button>
          </>
        )}

        {appt.status === "COMPLETED" && <span>Completed</span>}
      </td>
    </tr>
  );
});


  return (
    <div className="vet-dashboard">
      <header className="dashboard-header">
        <button className="btn-back" onClick={() => window.location.href="/home"}><FaArrowLeft /> Back</button>
        <h2 className="dashboard-title">PetCare Vet</h2>
        <div className="dashboard-user">
          <span>👋 {vet.user.name}</span>
          <button className="btn-logout" onClick={handleLogout}><FaSignOutAlt /> Logout</button>
        </div>
      </header>

      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <h6 className="sidebar-title">Vet Panel</h6>
          <nav className="sidebar-menu">
            <button onClick={() => setActiveTab("overview")} className="sidebar-menu-item"><FaUserMd /> Dashboard</button>
            <button onClick={() => setActiveTab("appointments")} className="sidebar-menu-item"><FaCalendarAlt /> Appointments</button>
            <button onClick={() => setActiveTab("notes")} className="sidebar-menu-item"><FaBookMedical /> Notes</button>
          </nav>
        </aside>

        <main className="dashboard-main">
          {activeTab === "overview" && (
            <>
            <h2 className="section-title">Dashboard Overview</h2>
<div className="overview-grid">
  <div className="overview-box total-owners">
    <div className="box-icon">👥</div>
    <div className="box-info">
      <h3>{petOwners.length}</h3>
      <p>Total Pet Owners</p>
    </div>
  </div>

  <div className="overview-box total-appointments">
    <div className="box-icon">📅</div>
    <div className="box-info">
      <h3>{appointments.length}</h3>
      <p>Total Appointments</p>
    </div>
  </div>

  <div className="overview-box pending-appts">
    <div className="box-icon">⏳</div>
    <div className="box-info">
      <h3>{appointments.filter(a => a.status==="PENDING").length}</h3>
      <p>Pending Appointments</p>
    </div>
  </div>

  <div className="overview-box confirmed-appts">
    <div className="box-icon">✅</div>
    <div className="box-info">
      <h3>{appointments.filter(a => a.status==="CONFIRMED").length}</h3>
      <p>Confirmed Appointments</p>
    </div>
  </div>
</div>


           <h2 className="section-title">Vet Profile</h2>
<div className="vet-profile-card">
  <div className="vet-profile-header">
    <h3>Profile Information</h3>
    <button 
      className={`btn-toggle ${editingProfile ? "save" : "edit"}`} 
      onClick={handleEditToggle}
    >
      {editingProfile ? <FaSave /> : <FaEdit />} {editingProfile ? "Save" : "Edit"}
    </button>
  </div>
  
  <div className="form-grid">
    <label>
      Name
      <input 
        name="name" 
        value={formData.name} 
        disabled={!editingProfile} 
        onChange={handleProfileChange} 
      />
    </label>
    <label>
      Phone
      <input 
        name="phone" 
        value={formData.phone} 
        disabled={!editingProfile} 
        onChange={handleProfileChange} 
      />
    </label>
    <label>
      Specialty
      <input 
        name="specialty" 
        value={formData.specialty} 
        disabled={!editingProfile} 
        onChange={handleProfileChange} 
      />
    </label>
    <label>
      Certificate
      <input 
        name="certificate" 
        value={formData.certificate} 
        disabled={!editingProfile} 
        onChange={handleProfileChange} 
      />
    </label>
    <label>
      Working Hours
      <input 
        name="workingHours" 
        value={formData.workingHours} 
        disabled={!editingProfile} 
        onChange={handleProfileChange} 
      />
    </label>
  </div>

  {editingProfile && (
    <button className="btn-save" onClick={handleSaveProfile}>
      <FaSave /> Save Changes
    </button>
  )}
</div>

<h2 className="section-title">Pet Owners & Pets</h2>
<div className="owners-card">
  <table className="owners-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Total Pets</th>
        <th>Pets</th>
      </tr>
    </thead>
    <tbody>
      {petOwners.map(owner => (
        <tr key={owner.userId}>
          <td>{owner.name}</td>
          <td>{owner.email}</td>
          <td>{owner.totalPets}</td>
          <td>{owner.pets.length > 0 ? owner.pets.map(p => p.name).join(", ") : "No pets"}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

            </>
          )}

       {activeTab === "appointments" && (
  <div>
    <h2 className="section-title">Vet Appointments</h2>
    <div className="appointments-card">
      <table className="appointments-table">
        <thead>
          <tr>
            <th>Pet Name</th>
            <th>Vet Name</th>
            <th>Date & Time</th>
            <th>Status</th>
            <th>Diagnosis</th>
            <th>Treatment</th>
            <th>Prescription</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(appt => (
            <AppointmentRow key={appt.appointmentId} appt={appt} />
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

{modalAppt && (
  <div className="modal-overlay2">
    <div className="modal-container">
      {/* Header */}
      <div className="modal-header">
        <h3>
          {modalAppt.diagnosis ? "Edit Notes" : "Add Notes"} -{" "}
          <span className="pet-highlight">{modalAppt.petName}</span>
        </h3>
        <button className="modal-close" onClick={() => setModalAppt(null)}>
          ×
        </button>
      </div>

      {/* Body */}
      <div className="modal-body">
        <div className="form-group">
          <label>Diagnosis</label>
          <input
            className="form-input"
            value={modalInput.diagnosis}
            onChange={(e) =>
              handleModalChange("diagnosis", e.target.value)
            }
            placeholder="Enter diagnosis..."
          />
        </div>

        <div className="form-group">
          <label>Treatment</label>
          <input
            className="form-input"
            value={modalInput.treatment}
            onChange={(e) =>
              handleModalChange("treatment", e.target.value)
            }
            placeholder="Enter treatment..."
          />
        </div>

        <div className="form-group">
          <label>Prescription</label>
          <input
            className="form-input"
            value={modalInput.prescription}
            onChange={(e) =>
              handleModalChange("prescription", e.target.value)
            }
            placeholder="Enter prescription..."
          />
        </div>
      </div>

      {/* Footer */}
      <div className="modal-footer">
        <button className="btn-secondary" onClick={() => setModalAppt(null)}>
          Cancel
        </button>
        <button className="btn-primary" onClick={handleSaveNotes}>
          Save Notes
        </button>
      </div>
    </div>
  </div>
)}



        {activeTab === "notes" && <HealthRecordsTab vet={vet} petOwners={petOwners} />}
        </main>
      </div>
    </div>
  );

}
