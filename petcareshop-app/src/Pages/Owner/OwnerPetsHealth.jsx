import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './OwnerPetsHealth.css';

function OwnerPetsHealth() {
  const userLocal = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [records, setRecords] = useState([]);
  const [editingPet, setEditingPet] = useState(null); // pet đang edit

  const speciesOptions = ['Dog', 'Cat', 'Rabbit', 'Bird'];
  const breedOptions = {
    Dog: ['Bulldog', 'Labrador', 'Poodle', 'Shiba Inu'],
    Cat: ['Siamese', 'Persian', 'Maine Coon', 'Bengal'],
    Rabbit: ['Holland Lop', 'Netherland Dwarf'],
    Bird: ['Parrot', 'Canary', 'Finch']
  };

  const [petForm, setPetForm] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    medicalHistory: '',
    image: null,
  });

  // --- Fetch pets ---
  useEffect(() => {
    axios.get(`http://localhost:8080/api/pets/owner/${userLocal.userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setPets(res.data);
        const storedPetId = localStorage.getItem('selectedPetId');
        const petToSelect = storedPetId ? res.data.find(p => p.petId === parseInt(storedPetId)) : res.data[0];
        if (petToSelect) setSelectedPet(petToSelect);
      })
      .catch(err => console.error(err));
  }, [userLocal.userId, token]);

  // --- Fetch health records ---
  useEffect(() => {
    if (!selectedPet) return;
    axios.get(`http://localhost:8080/api/health-records/pet/${selectedPet.petId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setRecords(res.data))
      .catch(err => console.error(err));
  }, [selectedPet, token]);

  // --- Add pet ---
  const addPet = async () => {
    if (!petForm.name || !petForm.species || !petForm.breed) return;
    try {
      const formData = new FormData();
      formData.append("name", petForm.name);
      formData.append("species", petForm.species);
      formData.append("breed", petForm.breed);
      formData.append("age", petForm.age);
      formData.append("medicalHistory", petForm.medicalHistory || '');
      if (petForm.image) formData.append("image", petForm.image);

      const res = await axios.post(`http://localhost:8080/api/pets/${userLocal.userId}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      setPets([...pets, res.data]);
      setPetForm({ name: '', species: '', breed: '', age: '', medicalHistory: '', image: null });
      setSelectedPet(res.data);
      localStorage.setItem('selectedPetId', res.data.petId);
    } catch (err) {
      console.error(err);
    }
  };

  // --- Edit pet ---
  const startEditPet = (pet) => {
    setEditingPet(pet);
    setPetForm({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      medicalHistory: pet.medicalHistory,
      image: null
    });
  };

  const saveEditPet = async () => {
    if (!editingPet) return;
    try {
      const formData = new FormData();
      formData.append("name", petForm.name);
      formData.append("species", petForm.species);
      formData.append("breed", petForm.breed);
      formData.append("age", petForm.age);
      formData.append("medicalHistory", petForm.medicalHistory || '');
      if (petForm.image) formData.append("image", petForm.image);

      const res = await axios.put(`http://localhost:8080/api/pets/${editingPet.petId}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      setPets(pets.map(p => p.petId === editingPet.petId ? res.data : p));
      setSelectedPet(res.data);
      setEditingPet(null);
      setPetForm({ name: '', species: '', breed: '', age: '', medicalHistory: '', image: null });
    } catch (err) {
      console.error(err);
    }
  };

  // --- Delete pet ---
 

  // --- Select pet ---
  const handleSelectPet = (pet) => {
    setSelectedPet(pet);
    localStorage.setItem('selectedPetId', pet.petId);
  };

  return (
    <div className="owner-page-modern">
      <h2 className="page-title">My Pets & Health Records</h2>
      <div className="main-grid">

        {/* Left panel: Add/Edit pet + list */}
        <div className="left-panel">
          <div className="card add-pet-card">
            <h3>{editingPet ? "Edit Pet" : "Add New Pet"}</h3>
            <div className="form-grid">
              <input type="text" placeholder="Name" value={petForm.name} onChange={e => setPetForm({ ...petForm, name: e.target.value })} />
              <select value={petForm.species} onChange={e => setPetForm({ ...petForm, species: e.target.value, breed: '' })}>
                <option value="">Select Species</option>
                {speciesOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <div>
                <label>Breed:</label>
                <input
                  list="breed-list"
                  value={petForm.breed}
                  onChange={e => setPetForm({ ...petForm, breed: e.target.value })}
                  disabled={!petForm.species}
                  placeholder={petForm.species ? "Select or type breed" : "Select species first"}
                />
                <datalist id="breed-list">
                  {petForm.species &&
                    breedOptions[petForm.species].map(b => (
                      <option key={b} value={b} />
                    ))
                  }
                </datalist>
              </div>
              <input type="number" placeholder="Age" value={petForm.age} onChange={e => setPetForm({ ...petForm, age: parseInt(e.target.value) || '' })} />
            <div>
  <label>Medical History:</label>
  <input
    list="medical-history-list"
    placeholder="Vaccines, past illnesses, allergies..."
    value={petForm.medicalHistory}
    onChange={e => setPetForm({ ...petForm, medicalHistory: e.target.value })}
  />
  <datalist id="medical-history-list">
    <option value="Vaccinated" />
    <option value="Allergies" />
    <option value="Previous Surgery" />
    <option value="Chronic Disease" />
    <option value="Regular Checkup" />
    <option value="Dewormed" />
    <option value="Spayed/Neutered" />
  </datalist>
</div>
<small>Choose from common conditions or type your own.</small>

              <input type="file" accept="image/*" onChange={e => setPetForm({ ...petForm, image: e.target.files[0] })} />
            </div>
            {editingPet ? (
              <div>
                <button className="btn-add" onClick={saveEditPet}>Save Changes</button>
                <button className="btn-delete" onClick={() => { setEditingPet(null); setPetForm({ name: '', species: '', breed: '', age: '', medicalHistory: '', image: null }); }}>Cancel</button>
              </div>
            ) : (
              <button className="btn-add" onClick={addPet}>Add Pet</button>
            )}
          </div>

          <div className="pet-tabs">
            {pets.map(p => (
              <button
                key={p.petId}
                className={`pet-tab ${selectedPet?.petId === p.petId ? 'active' : ''}`}
                onClick={() => handleSelectPet(p)}
              >
                {p.name || 'Unnamed'}
              </button>
            ))}
          </div>
        </div>

        {/* Right panel: Pet info + health records */}
        <div className="right-panel">
          {selectedPet && (
            <div className="card pet-info-card-modern">
              <div className="pet-header">
                <h3>{selectedPet.name} ({selectedPet.species})</h3>
            
                <button className="btn-add" onClick={() => startEditPet(selectedPet)}>Edit</button>
              </div>
              <div className="pet-content">
                {selectedPet.imageUrl ? (
                  <div className="pet-image-wrapper">
                    <img src={`http://localhost:8080${selectedPet.imageUrl}`} alt={selectedPet.name} className="pet-image" />
                  </div>
                ) : (
                  <div className="pet-image-wrapper placeholder">No Image</div>
                )}
                <div className="pet-details">
                  <p><strong>Breed:</strong> {selectedPet.breed}</p>
                  <p><strong>Age:</strong> {selectedPet.age}</p>
                  <p><strong>Medical History:</strong> {selectedPet.medicalHistory}</p>
                </div>
              </div>
            </div>
          )}

        {selectedPet && (
  <div className="health-records-container">
    <h3 className="records-title">Health Records - {selectedPet.name}</h3>
    
    {records.length === 0 && (
      <p className="no-records">No health records yet.</p>
    )}

    <div className="records-list">
      {records.map(r => (
        <div key={r.recordId} className="record-card">
          <div className="record-top">
            <span className={`record-tag ${r.type ? r.type.toLowerCase() : ''}`}>
              {r.type || 'Unknown'}
            </span>
            <span className="record-date">
              📅 {new Date(r.date).toLocaleDateString()}
            </span>
            <span className="record-vet">
              👨‍⚕️ {r.vetName || "Unknown"}
            </span>
          </div>
          <div className="record-body">
            <p>{r.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)}

        </div>

      </div>
    </div>
  );
}

export default OwnerPetsHealth;
