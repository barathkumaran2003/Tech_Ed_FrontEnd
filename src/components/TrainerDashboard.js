import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./TrainerDashboard.css";
import DefaultAvatar from "../images/man.png";
import { BASE_URL } from "../Config";

const TrainerDashboard = () => {
  const { trainerId } = useParams(); // Trainer ID is numeric!
  const [trainer, setTrainer] = useState(null);
  const [assignedCourses, setAssignedCourses] = useState([]);
  const [mappedStudents, setMappedStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("courses");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { if (trainerId) fetchTrainerData(); }, [trainerId]);

  const fetchTrainerData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch trainer details by numeric trainerId
      const resTrainer = await fetch(`${BASE_URL}/api/trainer/${encodeURIComponent(trainerId)}`);
      if (!resTrainer.ok) throw new Error("Failed to fetch trainer data.");
      const trainerData = await resTrainer.json();
      setTrainer(trainerData);

      // Fetch mappings for this trainer by trainerId (always 200 OK, possibly empty)
      const resMappings = await fetch(`${BASE_URL}/api/mapping/forTrainer/${encodeURIComponent(trainerId)}`);
      if (!resMappings.ok) throw new Error("Failed to fetch trainer mappings.");
      const mappings = await resMappings.json();

      // Extract unique courses & students from mappings
      const coursesSet = new Set();
      const studentsSet = new Set();
      mappings.forEach(mapping => {
        if (mapping.course) coursesSet.add(mapping.course);
        if (Array.isArray(mapping.students)) mapping.students.forEach(s => studentsSet.add(s));
      });
      setAssignedCourses([...coursesSet]);
      setMappedStudents([...studentsSet].map(name => ({ name })));
    } catch (err) {
      setTrainer(null);
      setAssignedCourses([]);
      setMappedStudents([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading trainer profile...</p>;
  if (error) return <p className="error-message" style={{ color: "red" }}>Error: {error}</p>;
  if (!trainer) return <p>No trainer data available.</p>;

  return (
    <div className="trainer-dashboard">
      <div className="top-bar">
        <input
          type="search"
          placeholder="Search students, courses, or data..."
          className="search-bar"
          aria-label="Search in dashboard"
        />
      </div>
      <div className="trainer-profile-card">
        <img
          src={trainer.profilePicUrl || DefaultAvatar}
          alt={trainer.fullName || "Trainer"}
          className="trainer-photo"
          loading="lazy"
        />
        <div className="trainer-details">
          <h2>{trainer.fullName}</h2>
          <p>Email: {trainer.email || "N/A"}</p>
          <p>Contact: {trainer.phone || "N/A"}</p>
          <p>Qualification: {trainer.qualification || "N/A"}</p>
          <div className="tags">
            {trainer.skills?.split(",").map((tag, i) => (
              <span key={i} className="tag">{tag.trim()}</span>
            ))}
          </div>
          <p>Available: {trainer.daysAvailable || "N/A"}, {trainer.timeSlots || "N/A"}</p>
        </div>
      </div>
      <div className="kpi-cards">
        <div className="kpi-card">Courses Assigned: <strong>{assignedCourses.length}</strong></div>
        <div className="kpi-card">Students Mapped: <strong>{mappedStudents.length}</strong></div>
        <div className="kpi-card">Upcoming Tests: <strong>3</strong></div>
        <div className="kpi-card">Feedback Rating: <strong>⭐⭐⭐⭐☆</strong></div>
      </div>
      <div className="tabs" role="tablist" aria-label="Trainer dashboard tabs">
        <button
          role="tab"
          aria-selected={activeTab === "courses"}
          className={`tab ${activeTab === "courses" ? "active" : ""}`}
          onClick={() => setActiveTab("courses")}
        >Assigned Courses</button>
        <button
          role="tab"
          aria-selected={activeTab === "tracker"}
          className={`tab ${activeTab === "tracker" ? "active" : ""}`}
          onClick={() => setActiveTab("tracker")}
        >Student Tracker</button>
        <button
          role="tab"
          aria-selected={activeTab === "communication"}
          className={`tab ${activeTab === "communication" ? "active" : ""}`}
          onClick={() => setActiveTab("communication")}
        >Notifications & Communication</button>
      </div>
      <div className="tab-content">
        {activeTab === "courses" && (
          <div className="course-grid">
            {assignedCourses.length === 0 ? (
              <p>You have no assigned courses.</p>
            ) : assignedCourses.map((course, i) => (
              <div key={i} className="course-card">
                <img src="/course-thumbnail.svg" alt={`${course} thumbnail`} loading="lazy" />
                <h4>{course}</h4>
                <p>Duration: --</p>
                <p>Enrolled Students: --</p>
                <p>Schedule: --</p>
                <button onClick={() => alert(`View details of ${course}`)}>View Details</button>
                <button onClick={() => alert(`Edit content of ${course}`)}>Edit Content</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "tracker" && (
          <>
            {mappedStudents.length === 0 ? (
              <p>No mapped students found.</p>
            ) : (
              <table className="student-table" aria-label="Students tracker table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Courses</th>
                    <th>Progress</th>
                    <th>Test Result</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mappedStudents.map((student, idx) => (
                    <tr key={idx}>
                      <td>{student.name}</td>
                      <td>{assignedCourses.join(", ") || "N/A"}</td>
                      <td>--%</td>
                      <td>--%</td>
                      <td>
                        <button onClick={() => alert(`Message ${student.name}`)}>Message</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {activeTab === "communication" && (
          <div className="communication-panel">
            <h3>Announcements</h3>
            <p>Upcoming test for "Advanced Java" on 20th May.</p>
            <p>Reminder: Submit feedback for recent tests.</p>
            <h3>Messages</h3>
            <p><strong>Alice:</strong> Need help with Module 3.</p>
            <p><strong>Trainer:</strong> Sure, let's discuss tomorrow.</p>
            <h3>Alerts</h3>
            <p>Low-performing students: Charlie (45% average)</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerDashboard;
