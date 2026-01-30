import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './OwnerAppointments.css';

function OwnerAppointments() {
  const userLocal = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [pets, setPets] = useState([]);
  const [selectedPets, setSelectedPets] = useState([]);
  const [vets, setVets] = useState([]);
  const [date, setDate] = useState('');
  const [appointments, setAppointments] = useState([]); // owner's appointments
  const [appointmentsByVet, setAppointmentsByVet] = useState({}); // vetId -> appointments in selected date
  const [toast, setToast] = useState({ message: '', type: '' });
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedVet, setSelectedVet] = useState(null);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  const fetchAppointments = () => {
    axios.get(`http://localhost:8080/api/appointments/owner/${userLocal.userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setAppointments(res.data))
    .catch(() => showToast("Error fetching appointments", "error"));
  };

  // Load pets + vets + owner's appointments
  useEffect(() => {
    axios.get(`http://localhost:8080/api/pets/owner/${userLocal.userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setPets(res.data))
    .catch(() => showToast("Error fetching pets", "error"));

    axios.get('http://localhost:8080/api/vets', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setVets(res.data))
    .catch(() => showToast("Error fetching vets", "error"));

    fetchAppointments();
  }, [userLocal.userId, token]);

  // When date changes, fetch appointments for all vets
  useEffect(() => {
    if (!date || vets.length === 0) return;

    const fetchForAllVets = async () => {
      const results = {};
      for (let vet of vets) {
        try {
          const res = await axios.get(`http://localhost:8080/api/appointments/vet/${vet.vetId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          results[vet.vetId] = res.data.filter(a => a.dateTime?.slice(0,10) === date);
        } catch (e) {
          results[vet.vetId] = [];
        }
      }
      setAppointmentsByVet(results);
    };

    fetchForAllVets();
  }, [date, vets, token]);

  // Generate available slots based on workingHours + vet's appointments
 // Generate available slots based on workingHours + vet's appointments
const getAvailableSlots = (vet, date) => {
  if (!vet || !date) return [];

  const [startStr, endStr] = vet.workingHours.split('-');
  const startHour = parseInt(startStr.split(':')[0]);
  const endHour = parseInt(endStr.split(':')[0]);

  const vetAppointments = appointmentsByVet[vet.vetId] || [];
  const busyTimes = vetAppointments
    .filter(a => a.status === "PENDING" || a.status === "CONFIRMED") // ✅ chỉ block slot chưa hoàn thành
    .map(a => {
      const d = new Date(a.dateTime);
      return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
    });

  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    const timeStr = `${String(h).padStart(2,'0')}:00`;
    slots.push({
      time: timeStr,
      available: !busyTimes.includes(timeStr)
    });
  }
  return slots;
};


  const togglePetSelection = (pet) => {
    if (selectedPets.find(p => p.petId === pet.petId)) {
      setSelectedPets(selectedPets.filter(p => p.petId !== pet.petId));
    } else {
      setSelectedPets([...selectedPets, pet]);
    }
  };

  const bookAppointment = async () => {
    if (!selectedPets.length || !selectedVet || !selectedSlot || !date) {
      showToast("Please select all fields", "error");
      alert("Please select all fields before booking!");
      return;
    }

    const petIds = selectedPets.map(p => p.petId);
    const dateTime = `${date}T${selectedSlot}:00`;

    try {
      await axios.post(
        'http://localhost:8080/api/appointments/multi',
        { ownerId: userLocal.userId, petIds, vetId: selectedVet.vetId, dateTime, status: "PENDING" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchAppointments();
      showToast("Appointments booked successfully!", "success");
      alert(`Booked with ${selectedVet.user?.name} at ${selectedSlot} for ${selectedPets.map(p => p.name).join(", ")}`);
      setSelectedSlot(null);
      setSelectedVet(null);
      setSelectedPets([]);
    } catch (err) {
      console.error(err);
      fetchAppointments();
      if (err.response?.status === 409) {
        showToast("Slot already busy, choose another one", "error");
        alert("One of your pets already has an appointment at this time!");
      } else {
        showToast("Booking failed", "error");
        alert("Booking failed, please try again later!");
      }
    }
  };

  return (
    <div className="appointment-container">
   <h2>Book Appointments</h2>

<div className="form-group">
  <label className="form-label">Select Pets</label>
  <div className="pets-grid">
    {Array.from(new Map(pets.map(p => [p.petId, p])).values()).map(p => {
      const isSelected = selectedPets.some(sp => sp.petId === p.petId);
      return (
        <div
          key={p.petId}
          className={`pet-card ${isSelected ? 'selected' : ''}`}
          onClick={() => togglePetSelection(p)}
        >
          <div className="pet-avatar">
            <span>{p.name.charAt(0).toUpperCase()}</span>
          </div>
          <div className="pet-info">
            <h4>{p.name}</h4>
            <p>{p.species}</p>
          </div>
          <div className="checkbox">
            <input
              type="checkbox"
              checked={isSelected}
              readOnly
            />
          </div>
        </div>
      );
    })}
  </div>
</div>


      <div className="form-group">
        <label>Date</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <h3>Available Veterinarians</h3>
      <div className="vet-list">
        {vets.map(vet => (
          <div key={vet.vetId} className={`vet-card ${selectedVet?.vetId === vet.vetId ? 'selected' : ''}`}>
            <h4>{vet.user?.name || 'N/A'}</h4>
            <p><strong>Specialty:</strong> {vet.specialty}</p>
            <p><strong>Certificate:</strong> {vet.certificate}</p>
            <p><strong>Working Hours:</strong> {vet.workingHours}</p>

            <div className="slots">
              {getAvailableSlots(vet, date).map(slot => (
                <button
                  key={slot.time}
                  disabled={!slot.available}
                  className={`slot-btn ${slot.available ? 'available' : 'busy'}`}
                  onClick={() => { if(slot.available) { setSelectedSlot(slot.time); setSelectedVet(vet); } }}
                >
                  {slot.time} {!slot.available && "(Busy)"}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedSlot && selectedVet && getAvailableSlots(selectedVet, date).find(s => s.time === selectedSlot)?.available && (
        <button className="btn-book" onClick={bookAppointment}>
          Book {selectedSlot} with {selectedVet.user?.name || 'N/A'} for {selectedPets.length} pet(s)
        </button>
      )}
<h3 className="section-title">Reservations</h3>
<div className="appointments-grid">
  {appointments
    .filter(a => a.status !== "COMPLETED")
    .map(a => (
      <div key={a.appointmentId} className="appointment-card">
        <div className="appointment-header">
          <span className={`status-badge ${a.status.toLowerCase()}`}>
            {a.status}
          </span>
        </div>
        <div className="appointment-body">
          <p><strong>🐾 Pet:</strong> {a.petName || 'N/A'}</p>
          <p><strong>👨‍⚕️ Veterinarian:</strong> {a.vetName || 'N/A'}</p>
          <p><strong>📅 Date:</strong> {a.dateTime ? new Date(a.dateTime).toLocaleString() : 'N/A'}</p>
        </div>
      </div>
    ))}
</div>


<h3 className="section-title">Completed Appointments</h3>
<div className="completed-appointments">
  {appointments
    .filter(a => a.status === "COMPLETED")
    .map(a => (
      <div key={a.appointmentId} className="completed-card">
        <div className="completed-header">
          <div className="header-left">
            <h4>{a.petName || "Unknown Pet"}</h4>
            <span className="vet-name">with {a.vetName || "Unknown Vet"}</span>
          </div>
          <span className="completed-date">
            {a.dateTime ? new Date(a.dateTime).toLocaleString() : "N/A"}
          </span>
        </div>

        <div className="completed-body">
          {a.diagnosis && (
            <div className="info-box diagnosis">
              🩺 <strong>Diagnosis:</strong> {a.diagnosis}
            </div>
          )}
          {a.treatment && (
            <div className="info-box treatment">
              💊 <strong>Treatment:</strong> {a.treatment}
            </div>
          )}
          {a.prescription && (
            <div className="info-box prescription">
              📋 <strong>Prescription:</strong> {a.prescription}
            </div>
          )}
        </div>
      </div>
    ))}
</div>




      {toast.message && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  );
}

export default OwnerAppointments;
