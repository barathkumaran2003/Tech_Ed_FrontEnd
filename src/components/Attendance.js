import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Download } from "lucide-react";
import "./Attendance.css"; // Make sure this file exists

const AttendancePage = () => {
  const [view, setView] = useState("students");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());

  const studentData = [
    { name: "John Doe", punchIn: "9:00 AM", punchOut: "5:00 PM", status: "Present", leaveDays: 2 },
    { name: "Jane Smith", punchIn: "—", punchOut: "—", status: "Absent", leaveDays: 5 },
  ];

  const trainerData = [
    {
      name: "Trainer Sam",
      punchIn: "8:45 AM",
      punchOut: "4:00 PM",
      status: "Present",
      leaves: { casual: 1, sick: 0, compensation: 2, earned: 0, wfh: 1 },
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Present":
        return "text-green-600";
      case "Absent":
        return "text-red-500";
      case "Late":
        return "text-yellow-500";
      case "Leave":
        return "text-blue-500";
      default:
        return "text-gray-500";
    }
  };

  const filteredStudents = studentData.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredTrainers = trainerData.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="attendance-content">
      <h2 className="attendance-header">Attendance Tracker</h2>

      <div className="attendance-topbar">
        <div className="tab-buttons">
          <Button
            onClick={() => setView("students")}
            variant={view === "students" ? "default" : "outline"}
          >
            Students
          </Button>
          <Button
            onClick={() => setView("trainers")}
            variant={view === "trainers" ? "default" : "outline"}
          >
            Trainers
          </Button>
        </div>
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search by name..."
            className="border rounded px-3 py-2 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
          <Button variant="outline" className="flex items-center gap-2">
            <Download size={16} />
            Export
          </Button>
        </div>
      </div>

      {view === "students" && (
        <>
          <h3 className="text-xl font-semibold mt-6">Student Attendance</h3>
          <Card className="attendance-card">
            <CardContent className="p-4">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Punch In</th>
                    <th>Punch Out</th>
                    <th>Status</th>
                    <th>Total Leave Days</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((person, index) => (
                    <tr key={index}>
                      <td className="font-medium">{person.name}</td>
                      <td>{person.punchIn}</td>
                      <td>{person.punchOut}</td>
                      <td className={`font-semibold ${getStatusColor(person.status)}`}>{person.status}</td>
                      <td>{person.leaveDays || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </>
      )}

      {view === "trainers" && (
        <>
          <h3 className="text-xl font-semibold mt-6">Trainer Attendance & Leaves</h3>
          <Card className="attendance-card">
            <CardContent className="p-4">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Punch In</th>
                    <th>Punch Out</th>
                    <th>Status</th>
                    <th>Casual</th>
                    <th>Sick</th>
                    <th>Comp.</th>
                    <th>Earned</th>
                    <th>WFH</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTrainers.map((person, index) => (
                    <tr key={index}>
                      <td className="font-medium">{person.name}</td>
                      <td>{person.punchIn}</td>
                      <td>{person.punchOut}</td>
                      <td className={`font-semibold ${getStatusColor(person.status)}`}>{person.status}</td>
                      <td>{person.leaves?.casual || 0}</td>
                      <td>{person.leaves?.sick || 0}</td>
                      <td>{person.leaves?.compensation || 0}</td>
                      <td>{person.leaves?.earned || 0}</td>
                      <td>{person.leaves?.wfh || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default AttendancePage;