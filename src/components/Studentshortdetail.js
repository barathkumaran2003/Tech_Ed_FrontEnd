import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './Studentshortdetails.css';
import person from '../images/man.png'; 
import { BASE_URL } from '../Config';

const Studentshortdetail = () => {
    const [students, setStudents] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await fetch(`${BASE_URL}/api/student`);
            const data = await response.json();
            console.log(data);

            const formattedData = data.map(student => ({
                name: student.name,
                studentId: student.studentId || 'N/A',
                email: student.email || 'N/A',
                phone: student.contact,
                courses: [student.course, student.combo].filter(Boolean),
                trainers: [student.trainer].filter(Boolean),
                image: person,
                profilePicUrl: student.profilePicUrl || null, // If you have profilePicUrl from data
            }));

            setStudents(formattedData);
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    const handleDelete = async (studentId) => {
  if (window.confirm("Are you sure you want to delete this student?")) {
    try {
      const res = await fetch(`${BASE_URL}/api/student/${studentId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        alert('Student deleted successfully');
        fetchStudents(); // refresh list after deletion
      } else {
        alert('Failed to delete student');
      }
    } catch (error) {
      alert('Error deleting student');
      console.error(error);
    }
  }
};


    const filteredStudents = students.filter(student =>
        student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.studentId?.toString().toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="student-short-detail">
            <h1>Student Management</h1>

            <input 
                type="text" 
                placeholder="Search by Name or ID..." 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="search-input"
            />

            {filteredStudents.map((student, idx) => (
                <div key={idx} className="Student-card">
                    <div className="student-image">
                        <img 
  src={student.profilePicUrl || person} 
  alt="Student" 
  className="profile-pics" 
/>

                    </div>
                    <div className="info-section">
                        <h2>{student.name}</h2>
                        <p>ID: GT{student.studentId}</p>
                        <p>Email: {student.email}</p>
                        <p>Mobile: {student.phone}</p>
                        <div className="badges">
                            {student.courses.map((course, i) => (
                                <span key={i} className="badge blue">{course}</span>
                            ))}
                            {student.trainers.map((trainer, i) => (
                                <span key={i} className="badge green">{trainer}</span>
                            ))}
                        </div>
                    </div>
                    <button 
  className="save-btn top-right12" 
  onClick={() => navigate(`/student-profile/${student.studentId}`)} // PASS studentId here
>
  View Profile
</button>

                    <button 
  className="save-btn top-right123" 
  onClick={() => handleDelete(student.studentId)}
>
  Delete
</button>

                </div>
            ))}
        </div>
    );
};

export default Studentshortdetail;
