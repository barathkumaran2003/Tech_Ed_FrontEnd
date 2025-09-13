import React, { useState, useEffect } from 'react';
import './Collections.css';
import { BASE_URL } from '../Config';
import {
  parseISO,
  isWithinInterval,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
} from 'date-fns';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

const paymentModes = ['Cash', 'Credit Card', 'Online Transfer'];

function App() {
  const [activeTab, setActiveTab] = useState('registration');

  // Student registration state
  const [studentData, setStudentData] = useState({
    name: '',
    course: '',
    combo: '',
    trainer: '',
    fees: '',
    couponOrReferral: '',
    paymentDate: '',
    contact: '',
    paymentMode: '',
    email: '',
    profilePic: null,
  });

  // Data states
  const [courses, setCourses] = useState([]); // dynamic course list
  const [combo, setCombo] = useState(false);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [reportFilter, setReportFilter] = useState('month');
  const [customDateRange, setCustomDateRange] = useState({ start: '', end: '' });

  // Fetch courses from backend
  const fetchCourses = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/course`);
      if (!response.ok) throw new Error('Failed to fetch courses');
      const data = await response.json();
      // Map to course names, fallback to title or empty string if needed
      const courseNames = data.map((c) => c.name || c.title || '');
      setCourses(courseNames);
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Fallback static list if backend call fails
      setCourses(['Mathematics', 'Science', 'English']);
    }
  };

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/student`);
      if (!response.ok) throw new Error('Failed to fetch students');
      const data = await response.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents([]);
    }
  };

  // Fetch trainers from backend
  const fetchTrainers = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/trainer`);
      if (!response.ok) throw new Error('Failed to fetch trainers');
      const data = await response.json();
      setTrainers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching trainers:', error);
      setTrainers([]);
    }
  };

  // On mount, fetch courses, students, trainers
  useEffect(() => {
    fetchCourses();
    fetchStudents();
    fetchTrainers();
  }, []);

  // Toggle combo dropdown visibility
  const toggleCombo = () => setCombo((prev) => !prev);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setStudentData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setStudentData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = '';

    if (studentData.profilePic) {
      const formData = new FormData();
      formData.append('file', studentData.profilePic);

      try {
        const res = await fetch(`${BASE_URL}/api/upload-profile`, {
          method: 'POST',
          body: formData,
        });
        if (!res.ok) throw new Error('Failed to upload profile picture');
        imageUrl = await res.text();
      } catch (error) {
        alert('Failed to upload profile picture');
        console.error(error);
        return;
      }
    }

    const studentPayload = {
      name: studentData.name,
      course: studentData.course,
      combo: studentData.combo,
      trainer: studentData.trainer,
      fees: studentData.fees,
      couponOrReferral: studentData.couponOrReferral,
      paymentDate: studentData.paymentDate,
      contact: studentData.contact,
      email: studentData.email,
      profilePicUrl: imageUrl,
      paymentMode: studentData.paymentMode,
    };

    try {
      const res = await fetch(`${BASE_URL}/api/student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentPayload),
      });
      if (res.ok) {
        alert('New Student registered successfully!');
        setStudentData({
          name: '',
          course: '',
          combo: '',
          trainer: '',
          fees: '',
          couponOrReferral: '',
          paymentDate: '',
          contact: '',
          paymentMode: '',
          email: '',
          profilePic: null,
        });
        fetchStudents();
      } else {
        alert('Failed to register student. Please try again.');
      }
    } catch (error) {
      alert('Failed to register student. Please try again.');
      console.error(error);
    }
  };

  // Filter change handlers for reports
  const handleFilterChange = (e) => setReportFilter(e.target.value);

  const handleCustomDateChange = (e) => {
    const { name, value } = e.target;
    setCustomDateRange((prev) => ({ ...prev, [name]: value }));
  };

  // Helper to check if string is valid ISO date
  const isValidDate = (dateStr) => {
    if (!dateStr) return false;
    const d = parseISO(dateStr);
    return !isNaN(d);
  };

  // Filter students based on date filter
  useEffect(() => {
    if (!students || students.length === 0) {
      setFilteredStudents([]);
      return;
    }

    let filtered = [];

    try {
      const now = new Date();

      switch (reportFilter) {
        case 'week': {
          const start = startOfWeek(now, { weekStartsOn: 1 });
          const end = endOfWeek(now, { weekStartsOn: 1 });
          filtered = students.filter(
            (s) =>
              s.paymentDate &&
              isValidDate(s.paymentDate) &&
              isWithinInterval(parseISO(s.paymentDate), { start, end })
          );
          break;
        }
        case 'month': {
          const start = startOfMonth(now);
          const end = endOfMonth(now);
          filtered = students.filter(
            (s) =>
              s.paymentDate &&
              isValidDate(s.paymentDate) &&
              isWithinInterval(parseISO(s.paymentDate), { start, end })
          );
          break;
        }
        case 'year': {
          const start = startOfYear(now);
          const end = endOfYear(now);
          filtered = students.filter(
            (s) =>
              s.paymentDate &&
              isValidDate(s.paymentDate) &&
              isWithinInterval(parseISO(s.paymentDate), { start, end })
          );
          break;
        }
        case 'custom': {
          if (customDateRange.start && customDateRange.end) {
            const start = parseISO(customDateRange.start);
            const end = parseISO(customDateRange.end);
            if (isValidDate(customDateRange.start) && isValidDate(customDateRange.end)) {
              filtered = students.filter(
                (s) =>
                  s.paymentDate &&
                  isValidDate(s.paymentDate) &&
                  isWithinInterval(parseISO(s.paymentDate), { start, end })
              );
            }
          } else {
            filtered = [];
          }
          break;
        }
        default:
          filtered = students;
      }
    } catch {
      filtered = students;
    }

    setFilteredStudents(filtered);
  }, [students, reportFilter, customDateRange]);

  // Report generation alert
  const generateReport = () => {
    if (reportFilter === 'custom') {
      if (!customDateRange.start || !customDateRange.end) {
        alert('Please select a custom date range');
        return;
      }
      alert(`Generating report from ${customDateRange.start} to ${customDateRange.end}`);
    } else {
      alert(`Generating report for ${reportFilter}`);
    }
  };

  // Export PDF
  const downloadReportPDF = () => {
    if (filteredStudents.length === 0) {
      alert('No data to export');
      return;
    }

    const doc = new jsPDF();
    doc.text('Collections Report', 14, 20);
    const columns = ['Student Name', 'Course', 'Fees', 'Date of Payment'];
    const rows = filteredStudents.map((s) => [s.name, s.course, s.fees, s.paymentDate]);
    doc.autoTable({ head: [columns], body: rows, startY: 30 });
    doc.save('collections_report.pdf');
  };

  // Export Excel
  const downloadReportExcel = () => {
    if (filteredStudents.length === 0) {
      alert('No data to export');
      return;
    }
    const data = filteredStudents.map((s) => ({
      'Student Name': s.name,
      Course: s.course,
      Fees: s.fees,
      'Date of Payment': s.paymentDate,
    }));
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, 'Collections Report');
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([wbout], { type: 'application/octet-stream' }), 'collections_report.xlsx');
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      {/* Tabs */}
      <div className="tabs" role="tablist" aria-label="Student Management Tabs">
        <button
          id="tab-registration"
          role="tab"
          aria-selected={activeTab === 'registration'}
          aria-controls="panel-registration"
          className={`tab-btn${activeTab === 'registration' ? ' active' : ''}`}
          onClick={() => setActiveTab('registration')}
        >
          Student Registration
        </button>
        <button
          id="tab-report"
          role="tab"
          aria-selected={activeTab === 'report'}
          aria-controls="panel-report"
          className={`tab-btn${activeTab === 'report' ? ' active' : ''}`}
          onClick={() => {
            setActiveTab('report');
            fetchStudents();
          }}
        >
          Collections Report
        </button>
      </div>

      {/* Registration Form */}
      {activeTab === 'registration' && (
        <section id="panel-registration" role="tabpanel" aria-labelledby="tab-registration" className="tab-panel">
          <form onSubmit={handleSubmit} className="form">
            <h2>Register New Student</h2>

            <label>
              Student Name:
              <input
                type="text"
                name="name"
                value={studentData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter full name"
              />
            </label>

            <label>
              Course:
              <select
                name="course"
                value={studentData.course}
                onChange={(e) => {
                  handleInputChange(e);
                  toggleCombo();
                }}
                required
              >
                <option value="">Select Course</option>
                {courses.map((courseName) => (
                  <option key={courseName} value={courseName}>
                    {courseName}
                  </option>
                ))}
              </select>
            </label>

            {combo && (
              <label>
                Combo:
                <select name="combo" value={studentData.combo} onChange={handleInputChange} required>
                  <option value="">Select Course</option>
                  {courses.map((courseName) => (
                    <option key={courseName} value={courseName}>
                      {courseName}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label>
              Trainer:
              <select name="trainer" value={studentData.trainer} onChange={handleInputChange} required>
                <option value="">Select Trainer</option>
                {trainers.map((trainer) => (
                  <option
                    key={trainer._id || trainer.id || trainer.name || trainer.fullName}
                    value={trainer.name || trainer.fullName || trainer}
                  >
                    {trainer.name || trainer.fullName || trainer}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Fees:
              <input
                type="number"
                name="fees"
                value={studentData.fees}
                onChange={handleInputChange}
                required
                min="0"
                placeholder="Enter fees amount"
              />
            </label>

            <label>
              Coupons or Referrals:
              <input
                type="text"
                name="couponOrReferral"
                value={studentData.couponOrReferral}
                onChange={handleInputChange}
                placeholder="Enter coupon code or referral"
              />
            </label>

            <label>
              Date of Payment:
              <input type="date" name="paymentDate" value={studentData.paymentDate} onChange={handleInputChange} required />
            </label>

            <label>
              Contact:
              <input
                type="text"
                name="contact"
                value={studentData.contact}
                onChange={handleInputChange}
                required
                placeholder="Enter contact number"
              />
            </label>

            <label>
              Email Id:
              <input
                type="email"
                name="email"
                value={studentData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter Email Id"
              />
            </label>

            <label>
              Profile Picture:
              <input type="file" accept="image/*" name="profilePic" onChange={handleInputChange} />
            </label>

            <label>
              Payment Mode:
              <select name="paymentMode" value={studentData.paymentMode} onChange={handleInputChange} required>
                <option value="">Select Payment Mode</option>
                {paymentModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className="submit-btn">
              Register Student
            </button>
          </form>
        </section>
      )}

      {/* Collections Report */}
      {activeTab === 'report' && (
        <section id="panel-report" role="tabpanel" aria-labelledby="tab-report" className="tab-panel">
          <h2>Collections Report</h2>

          <div className="filter-group">
            <label>
              Filter by:
              <select value={reportFilter} onChange={handleFilterChange}>
                <option value="week">Week</option>
                <option value="month">Month</option>
                <option value="year">Year</option>
                <option value="custom">Custom Date Range</option>
              </select>
            </label>

            {reportFilter === 'custom' && (
              <div className="custom-date-range">
                <label>
                  Start Date:
                  <input type="date" name="start" value={customDateRange.start} onChange={handleCustomDateChange} required />
                </label>
                <label>
                  End Date:
                  <input type="date" name="end" value={customDateRange.end} onChange={handleCustomDateChange} required />
                </label>
              </div>
            )}
          </div>

          <div className="report-buttons">
            <button onClick={generateReport} className="btn primary">
              Generate Report
            </button>
            <button onClick={downloadReportPDF} className="btn secondary">
              Download PDF
            </button>
            <button onClick={downloadReportExcel} className="btn secondary">
              Download Excel
            </button>
          </div>

          <div className="report-table">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Course</th>
                  <th>Fees</th>
                  <th>Date of Payment</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center' }}>
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student, i) => (
                    <tr key={i}>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>{student.fees}</td>
                      <td>{student.paymentDate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
