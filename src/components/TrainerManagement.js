import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TrainerManagement.css";
import person from "../images/man.png";
import { BASE_URL } from "../Config";

export default function TrainerManagement() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    skills: "",
    daysAvailable: "",
    timeSlots: "",
    resume: null
  });
  const [search, setSearch] = useState("");
  const [trainers, setTrainers] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTrainers();
    // eslint-disable-next-line
  }, []);

  const fetchTrainers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/trainer`);
      if (!response.ok) throw new Error("Failed to fetch trainers");
      const data = await response.json();
      setTrainers(data);
    } catch {
      setTrainers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      qualification: "",
      experience: "",
      skills: "",
      daysAvailable: "",
      timeSlots: "",
      resume: null
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSend = {
      ...formData,
      date: new Date().toISOString().split("T")[0],
      status: "Approved"
    };
    delete dataToSend.resume; // No file upload here

    try {
      const response = await fetch(`${BASE_URL}/api/trainer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend)
      });
      if (!response.ok) throw new Error("Failed to register trainer");
      await fetchTrainers();
      alert("New Trainer registered successfully!");
      handleReset();
      setShowForm(false);
    } catch {
      alert("Failed to register trainer. Please try again.");
    }
  };

  const filteredTrainers = trainers.filter(trainer =>
    (trainer.fullName || "").toLowerCase().includes(search.toLowerCase()) ||
    (trainer.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="trainer-short-detail">
      <h1>Trainer Management</h1>
      <div className="trainer-actions-row">
        <input
          type="search"
          className="trainer-search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search Trainers"
        />
        <button
          className="toggle-form-btn"
          onClick={() => setShowForm(!showForm)}
          aria-expanded={showForm}
        >
          {showForm ? "Close Registration" : "Add New Trainer"}
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="trainer-form animated-fade-in">
          <input name="fullName" type="text" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input name="phone" type="text" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input name="qualification" type="text" placeholder="Qualification" value={formData.qualification} onChange={handleChange} />
          <input name="experience" type="text" placeholder="Years of Experience" value={formData.experience} onChange={handleChange} />
          <input name="skills" type="text" placeholder="Skills (Java, Python...)" value={formData.skills} onChange={handleChange} />
          <input name="daysAvailable" type="text" placeholder="Available Days" value={formData.daysAvailable} onChange={handleChange} />
          <input name="timeSlots" type="text" placeholder="Time Slots" value={formData.timeSlots} onChange={handleChange} />
          <input name="resume" type="file" accept=".pdf,.doc,.docx" onChange={handleChange} />
          <div className="form-buttons">
            <button type="submit">Submit</button>
            <button type="button" onClick={handleReset}>Reset</button>
          </div>
        </form>
      )}
      {loading && <div>Loading...</div>}
      <div className="trainer-card-grid">
        {filteredTrainers.length === 0 && !loading ? (
          <div className="empty-message">No trainers found.</div>
        ) : (
          filteredTrainers.map((trainer, idx) => (
            <div key={trainer.trainerId || trainer.id || idx} className="Trainer-card">
              <div className="trainer-img-section">
                <img src={person} alt="Avatar" className="profile-pics" />
              </div>
              <div className="info-section">
                <h2>{trainer.fullName}</h2>
                <p>Email: <span className="trainer-email-txt">{trainer.email}</span></p>
                <p>Trainer ID: <span className="trainer-id-txt">{trainer.trainerId || "N/A"}</span></p>
                <p>Phone: <span className="trainer-phone-txt">{trainer.phone}</span></p>
                <p>Qualification: <span className="trainer-qual-txt">{trainer.qualification}</span></p>
                <p>Exp: <span className="trainer-exp-txt">{trainer.experience} yr</span></p>
                <div className="badges">
                  {trainer.skills?.split(",").map((skill, i) => (
                    <span key={i} className="badge blue">{skill.trim()}</span>
                  ))}
                  <span className={`badge ${trainer.status ? trainer.status.toLowerCase() : "pending"}`}>
                    {trainer.status || "Pending"}
                  </span>
                </div>
                <div className="trainer-card-date">Date: {trainer.date}</div>
              </div>
              <button
                className="save-btn"
                onClick={() =>
                  navigate(`/trainer-profile/${encodeURIComponent(trainer.trainerId)}`)
                }
                aria-label={`View Profile of ${trainer.fullName}`}
              >
                View Profile
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
