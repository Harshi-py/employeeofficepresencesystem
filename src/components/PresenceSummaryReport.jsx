import React, { useState, useEffect } from "react";
import API from "../services/api";
import "./PresenceSummaryReport.css";

const PresenceSummaryReport = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPresenceReports();
  }, []);

  const fetchPresenceReports = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get("/presence/reports");
      console.log("Presence Reports:", res.data);
      setReports(res.data);
    } catch (err) {
      console.error("Error fetching reports:", err);
      setError("Failed to load presence reports from backend");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-message">Loading presence reports...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!reports || reports.length === 0) {
    return <div className="empty-message">No presence reports available</div>;
  }

  return (
    <div className="presence-summary-report">
      <h2>Presence Summary Report</h2>
      <table className="report-table">
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Department</th>
            <th>Team</th>
            <th>Designation</th>
            <th>Days Present</th>
            <th>Total Hours</th>
            <th>Avg Hours/Day</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report, index) => (
            <tr key={index}>
              <td>{report.employeeName}</td>
              <td>{report.department}</td>
              <td>{report.team}</td>
              <td>{report.designation}</td>
              <td className="center">{report.totalDaysPresent}</td>
              <td className="center">{report.totalHours.toFixed(2)}</td>
              <td className="center">{report.averageHoursPerDay.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PresenceSummaryReport;
