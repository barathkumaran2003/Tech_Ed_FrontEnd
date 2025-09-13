import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./StudentProfile.css";
import person from "../images/man.png"; // Please confirm this image path exists
import { BASE_URL } from "../Config";

const StudentProfile = () => {
  const { studentId } = useParams();
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [tab, setTab] = useState("academic");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
              setLoading(true);

        const res = await fetch(`${BASE_URL}/api/student/${studentId}`);
        if (!res.ok) throw new Error("Student not found");
        const data = await res.json();

        // Map fees: ensure default status and numeric amount
        const mappedFees = Array.isArray(data.fees)
          ? data.fees.map((fee, idx) => ({
              course: fee.course || (Array.isArray(data.courses) ? data.courses[idx] : data.course) || "N/A",
              amount: Number(fee.amount) || 0,
              status: fee.status ? fee.status : "Pending",
              _id: fee._id, // for any unique key if needed
            }))
          : [];

        setStudentInfo({
          ...data,
          fees: mappedFees,
          courses: [data.course, data.combo].filter(Boolean),
          trainers: [data.trainer].filter(Boolean),
        });
      } catch (error) {
        setStudentInfo(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [studentId]);

  const formatRupee = (amount) => {
    if (!amount || isNaN(amount)) return "";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const handlePayment = (course, amount, feeId) => {
    alert(`Simulated payment for course "${course}" amount: ${formatRupee(amount)}`);

    // Simulate payment status update locally
    setStudentInfo((prev) => {
      if (!prev) return prev;
      const updatedFees = prev.fees.map((fee) =>
        fee.course === course && fee.amount === amount
          ? { ...fee, status: "Paid" }
          : fee
      );
      return { ...prev, fees: updatedFees };
    });

    // TODO: Implement backend payment update API call here to persist status change
  };

  const getHalfAmount = (amount) => Math.ceil(amount / 2);

  const getProfileImageUrl = () => {
    if (studentInfo?.profilePicUrl) return studentInfo.profilePicUrl;
    if (studentInfo?.profilePic) return URL.createObjectURL(studentInfo.profilePic);
    const fallbackName = (studentInfo?.name || "").replace(/\s+/g, "");
    return `/images/${fallbackName}.png`;
  };

  if (loading)
    return <div className="student-loader">Loading Student Profile...</div>;

  if (!studentInfo)
    return <div className="student-loader">Student not found.</div>;

  return (
    <div className="profile-container">
      {/* Header */}
      <div className="profile-card">
        <div className="photo-section">
          <img src={getProfileImageUrl() || person} alt="Student" className="profile-pic" />
          <button className="upload-btn" disabled>
            Upload
          </button>
        </div>
        <div className="info-section">
          <h2>{studentInfo.name}</h2>
          <p>ID: {studentInfo.studentId}</p>
          <p>Email: {studentInfo.email}</p>
          <p>Phone: {studentInfo.contact}</p>

          <div className="badges" style={{ marginTop: 10 }}>
            {studentInfo.courses.map((course, idx) => (
              <span key={idx} className="badge blue">{course}</span>
            ))}
            {studentInfo.trainers.map((trainer, idx) => (
              <span key={idx} className="badge green">{trainer}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={tab === "academic" ? "active" : ""} onClick={() => setTab("academic")}>
          Academic Progress
        </button>
        <button className={tab === "personal" ? "active" : ""} onClick={() => setTab("personal")}>
          Personal & Contact Info
        </button>
      </div>

      {/* Tab content */}
      {tab === "academic" && (
        <>
          {/* Progress bars */}
          <div className="academic-tab">
            {studentInfo.courses.map((course, idx) => (
              <div key={idx} style={{ marginBottom: 16 }}>
                <label>{course}</label>
                <progress value="70" max="100" style={{ width: "100%" }}></progress>
              </div>
            ))}

            <div className="chart">[Chart Placeholder]</div>

            {/* Fees table */}
            <table className="fees-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Payment Options</th>
                </tr>
              </thead>
              <tbody>
                {studentInfo.fees.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center" }}>No fee data available.</td>
                  </tr>
                ) : (
                  studentInfo.fees.map((fee, idx) => {
                    const status = (fee.status || "Pending").toLowerCase();
                    return (
                      <tr key={idx}>
                        <td>{fee.course || studentInfo.courses[0] || "N/A"}</td>
                        <td><span className={`status-badge ${status}`}>{fee.status || "Pending"}</span></td>
                        <td>{formatRupee(fee.amount)}</td>
                        <td>
                          {status === "pending" ? (
                            <>
                              <button className="pay-button half" onClick={() => handlePayment(fee.course, getHalfAmount(fee.amount), fee._id)} style={{ marginRight: 8 }}>
                                Pay Half ({formatRupee(getHalfAmount(fee.amount))})
                              </button>
                              <button className="pay-button full" onClick={() => handlePayment(fee.course, fee.amount, fee._id)}>
                                Pay Full ({formatRupee(fee.amount)})
                              </button>
                            </>
                          ) : (
                            <span>—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "personal" && (
        <div className="personal-tab">
          <label>
            Date of Birth
            <input type="date" value={studentInfo.dob || ""} readOnly={!isEditing} />
          </label>

          <label>
            Address
            <textarea value={studentInfo.address || ""} readOnly={!isEditing}></textarea>
          </label>

          <label>
            Emergency Contact
            <input type="text" value={studentInfo.emergencyContact || ""} readOnly={!isEditing} />
          </label>

          <button disabled className="btn-reset-password">
            Reset Password
          </button>
        </div>
      )}

      <button className="btn-edit-toggle" onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? "Save" : "Edit"}
      </button>

      {/* Support Widget */}
      <div className="support-widget">
        <button onClick={() => alert("Raise Support Ticket")}>Raise Support Ticket</button>
        <button onClick={() => alert("Contact Trainer")}>Contact Trainer</button>
      </div>
    </div>
  );
};

export default StudentProfile;
