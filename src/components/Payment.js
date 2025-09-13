import React from "react";
import { useLocation } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const { course, user } = location.state || {};
  if (!course || !user) return <div>No payment data found.</div>;

  return (
    <div style={{ maxWidth: 500, margin: "3rem auto", background: "#fff", padding: "2rem", borderRadius: "1rem" }}>
      <h2>Payment for {course.title}</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Fees:</strong> {course.fees}</p>
      {/* Add your payment gateway integration here */}
      <button style={{ marginTop: 20, padding: "0.7rem 2rem", borderRadius: "1rem", background: "#2563eb", color: "#fff", fontWeight: 600, border: "none" }}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;