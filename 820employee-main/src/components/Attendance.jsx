import React, {  useState } from "react";
import axios from "axios";

function Attendance() {
  const [employeeId, setEmployeeId] = useState(""); // For searching employee attendance
  const [attendance, setAttendance] = useState([]); // Attendance list
  const [status, setStatus] = useState(""); // To mark Present or Absent

  // ✅ Fetch attendance of a specific employee
  const fetchAttendance = async () => {
    if (!employeeId) {
      alert("Please enter an Employee ID");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/attendance/employee/${employeeId}`
      );
      setAttendance(response.data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      alert("Could not fetch attendance. Check the Employee ID or server.");
    }
  };

  // ✅ Mark attendance
  const markAttendance = async () => {
    if (!employeeId || !status) {
      alert("Please enter Employee ID and select status");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/attendance/mark",
        {
          employeeId: parseInt(employeeId),
          status,
        }
      );

      alert(`Attendance marked as ${status}`);
      setAttendance((prev) => [...prev, response.data]);
      setStatus("");
    } catch (error) {
      console.error("Error marking attendance:", error);
      alert("Failed to mark attendance");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Employee Attendance Management
      </h2>

      {/* ✅ Attendance Form */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Mark Employee Attendance
        </h3>

        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <input
            type="number"
            placeholder="Enter Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-1/3"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-1/3"
          >
            <option value="">Select Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button
            onClick={markAttendance}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Mark Attendance
          </button>
        </div>
      </div>

      {/* ✅ Fetch Attendance */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          View Attendance Records
        </h3>
        <div className="flex gap-3 mb-4">
          <input
            type="number"
            placeholder="Enter Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full md:w-1/3"
          />
          <button
            onClick={fetchAttendance}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Get Attendance
          </button>
        </div>

        {/* ✅ Attendance List */}
        {attendance.length === 0 ? (
          <p className="text-gray-500">No attendance records found.</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-blue-100">
              <tr>
                <th className="border p-2">Employee ID</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a, index) => (
                <tr key={index}>
                  <td className="border p-2 text-center">{a.employeeId}</td>
                  <td
                    className={`border p-2 text-center font-semibold ${
                      a.status === "Present"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {a.status}
                  </td>
                  <td className="border p-2 text-center">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Attendance;
