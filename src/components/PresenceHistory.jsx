// // // import React, { useState, useEffect, useMemo } from "react";
// // // import API from "../services/api";
// // // import "./PresenceHistory.css";

// // // const PresenceHistory = () => {
// // //   const [presenceHistory, setPresenceHistory] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [selectedEmployee, setSelectedEmployee] = useState(null);
// // //   const [filters, setFilters] = useState({
// // //     search: "",
// // //     fromDate: "",
// // //     toDate: "",
// // //   });
// // //   const [lastRefresh, setLastRefresh] = useState(new Date());

// // //   useEffect(() => {
// // //     fetchPresenceHistory();
// // //   }, []);

// // //   const fetchPresenceHistory = async () => {
// // //     try {
// // //       setLoading(true);
// // //       setError(null);
// // //       const res = await API.get("/presence");
// // //       console.log("API Response:", res.data);

// // //       // Process and format the data
// // //       if (res.data && Array.isArray(res.data)) {
// // //         setPresenceHistory(res.data);
// // //         setLastRefresh(new Date());
// // //       } else {
// // //         setError("Invalid data format received from server");
// // //       }
// // //     } catch (err) {
// // //       console.error("Error fetching history:", err);
// // //       const errorMsg = err.response?.data?.message || err.message || "Failed to load presence history";
// // //       setError(errorMsg);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const refreshData = () => {
// // //     fetchPresenceHistory();
// // //   };

// // //   // Group data by employee name for timeline view
// // //   const employeeTimelines = useMemo(() => {
// // //     const groupedByEmployee = {};

// // //     presenceHistory.forEach((record) => {
// // //       // Support both native API format and WiFi log format
// // //       const empName = record.employeeName || record.name || "Unknown";
      
// // //       if (!groupedByEmployee[empName]) {
// // //         groupedByEmployee[empName] = {
// // //           name: empName,
// // //           department: record.department || "Unknown",
// // //           team: record.team || "Unknown",
// // //           designation: record.designation || "Unknown",
// // //           records: [],
// // //         };
// // //       }
      
// // //       // Convert record format if needed
// // //       const rawLoginTime =
// // //         record.loginTime || record.firstLogin || record.date || record.StartTime || null;
// // //       const rawLogoutTime =
// // //         record.logoutTime || record.lastLogout || record.EndTime || null;
// // //       const rawDate =
// // //         record.date || record.recordDate || rawLoginTime || new Date().toISOString();
// // //       const rawDuration =
// // //         record.durationHours ?? record.duration ?? 0;

// // //       const formattedRecord = {
// // //         loginTime: rawLoginTime,
// // //         logoutTime: rawLogoutTime,
// // //         duration: rawDuration,
// // //         durationHours:
// // //           typeof rawDuration === "number"
// // //             ? rawDuration
// // //             : parseFloat(rawDuration) || 0,
// // //         date: rawDate,
// // //         status: record.status || "Unknown",
// // //         ...record,
// // //       };
      
// // //       if (formattedRecord.loginTime || formattedRecord.date) {
// // //         groupedByEmployee[empName].records.push(formattedRecord);
// // //       }
// // //     });

// // //     // Sort records by date for each employee
// // //     Object.keys(groupedByEmployee).forEach((name) => {
// // //       groupedByEmployee[name].records.sort(
// // //         (a, b) => new Date(b.loginTime) - new Date(a.loginTime)
// // //       );
// // //     });

// // //     return Object.values(groupedByEmployee);
// // //   }, [presenceHistory]);

// // //   // Apply filters
// // //   const filteredEmployees = useMemo(() => {
// // //     return employeeTimelines.filter((emp) => {
// // //       const matchesSearch = emp.name
// // //         .toLowerCase()
// // //         .includes(filters.search.toLowerCase());

// // //       const matchesDateRange = emp.records.some((record) => {
// // //         const recordDate = new Date(
// // //           record.loginTime || record.date || record.firstLogin || record.recordDate || new Date()
// // //         )
// // //           .toISOString()
// // //           .split("T")[0];
// // //         const matchesFromDate =
// // //           !filters.fromDate || recordDate >= filters.fromDate;
// // //         const matchesToDate =
// // //           !filters.toDate || recordDate <= filters.toDate;
// // //         return matchesFromDate && matchesToDate;
// // //       });

// // //       return matchesSearch && matchesDateRange;
// // //     });
// // //   }, [employeeTimelines, filters]);

// // //   if (loading) {
// // //     return <div className="loading-message">Loading presence history...</div>;
// // //   }

// // //   if (error) {
// // //     return <div className="error-message">{error}</div>;
// // //   }

// // //   return (
// // //     <div className="presence-history-container">
// // //       <h2>Employee Presence History</h2>

// // //       {/* Filters */}
// // //       <div className="history-filters">
// // //         <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
// // //           <input
// // //             type="text"
// // //             placeholder="Search employee..."
// // //             value={filters.search}
// // //             onChange={(e) => setFilters({ ...filters, search: e.target.value })}
// // //             className="filter-input"
// // //           />
// // //           <input
// // //             type="date"
// // //             value={filters.fromDate}
// // //             onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
// // //             className="filter-input"
// // //           />
// // //           <input
// // //             type="date"
// // //             value={filters.toDate}
// // //             onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
// // //             className="filter-input"
// // //           />
// // //           <button
// // //             onClick={refreshData}
// // //             disabled={loading}
// // //             style={{
// // //               padding: "8px 16px",
// // //               backgroundColor: loading ? "#6c757d" : "#007bff",
// // //               color: "white",
// // //               border: "none",
// // //               borderRadius: "4px",
// // //               cursor: loading ? "not-allowed" : "pointer",
// // //               fontSize: "14px"
// // //             }}
// // //           >
// // //             {loading ? "🔄 Refreshing..." : "🔄 Refresh"}
// // //           </button>
// // //           <small style={{ color: "#6c757d", fontSize: "12px" }}>
// // //             Last updated: {lastRefresh.toLocaleString()}
// // //           </small>
// // //         </div>
// // //       </div>

// // //       {/* Employee Timelines */}
// // //       <div className="timelines-grid">
// // //         {filteredEmployees.map((emp) => (
// // //           <div
// // //             key={emp.name}
// // //             className="employee-timeline-card"
// // //             onClick={() =>
// // //               setSelectedEmployee(
// // //                 selectedEmployee === emp.name ? null : emp.name
// // //               )
// // //             }
// // //           >
// // //             <div className="timeline-header">
// // //               <h3>{emp.name}</h3>
// // //               <span className="record-count">{emp.records.length} days</span>
// // //             </div>
// // //             <p className="timeline-info">
// // //               <strong>Department:</strong> {emp.department}
// // //             </p>
// // //             <p className="timeline-info">
// // //               <strong>Team:</strong> {emp.team}
// // //             </p>

// // //             {selectedEmployee === emp.name && (
// // //               <div className="timeline-details">
// // //                 <h4>Daily Presence Record:</h4>
// // //                 <div className="records-list">
// // //                   {emp.records.map((record, idx) => (
// // //                     <div key={idx} className="record-item">
// // //                       <div className="record-date">
// // //                         {new Date(record.loginTime || record.date || record.firstLogin || record.recordDate).toLocaleDateString()}
// // //                       </div>
// // //                       <div className="record-status">
// // //                         <span
// // //                           className={`badge ${
// // //                             record.status === "Office" ? "office" : "remote"
// // //                           }`}
// // //                         >
// // //                           {record.status}
// // //                         </span>
// // //                       </div>
// // //                       <div className="record-times">
// // //                         <p>
// // //                           <strong>In:</strong>{" "}
// // //                           {record.loginTime || record.date || record.firstLogin
// // //                             ? new Date(record.loginTime || record.date || record.firstLogin).toLocaleTimeString()
// // //                             : "N/A"}
// // //                         </p>
// // //                         {record.logoutTime && (
// // //                           <p>
// // //                             <strong>Out:</strong>{" "}
// // //                             {new Date(record.logoutTime).toLocaleTimeString()}
// // //                           </p>
// // //                         )}
// // //                       </div>
// // //                       <div className="record-duration">
// // //                         <strong>Duration:</strong>{" "}
// // //                         {Number(record.durationHours ?? record.duration ?? 0).toFixed(2)} hrs
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             )}
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {filteredEmployees.length === 0 && (
// // //         <div className="empty-message">
// // //           No presence history found matching your criteria
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default PresenceHistory;
// import React, { useState, useEffect, useMemo } from "react";
// import API from "../services/api";
// import jsPDF from "jspdf";
// import "./PresenceHistory.css";

// const PresenceHistory = () => {
//   const [presenceHistory, setPresenceHistory] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [filters, setFilters] = useState({
//     search: "",
//     fromDate: "",
//     toDate: "",
//   });
//   const [lastRefresh, setLastRefresh] = useState(new Date());

//   useEffect(() => {
//     fetchPresenceHistory();
//   }, []);

//   const fetchPresenceHistory = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const res = await API.get("/presence");

//       if (res.data && Array.isArray(res.data)) {
//         setPresenceHistory(res.data);
//         setLastRefresh(new Date());
//       } else {
//         setError("Invalid data format received from server");
//       }
//     } catch (err) {
//       setError("Failed to load presence history");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const refreshData = () => fetchPresenceHistory();

//   // 📌 Download PDF
//   const downloadEmployeePDF = (emp) => {
//     const pdf = new jsPDF();

//     pdf.setFontSize(14);
//     pdf.text(`Employee: ${emp.name}`, 20, 20);
//     pdf.text(`Department: ${emp.department}`, 20, 30);
//     pdf.text(`Team: ${emp.team}`, 20, 40);

//     let y = 50;

//     emp.records.forEach((record, index) => {
//       const date = new Date(
//         record.loginTime || record.date
//       ).toLocaleDateString();

//       const login = record.loginTime
//         ? new Date(record.loginTime).toLocaleTimeString()
//         : "N/A";

//       const logout = record.logoutTime
//         ? new Date(record.logoutTime).toLocaleTimeString()
//         : "N/A";

//       pdf.text(
//         `${index + 1}. ${date} | In: ${login} | Out: ${logout} | ${record.status}`,
//         20,
//         y
//       );

//       y += 10;

//       if (y > 280) {
//         pdf.addPage();
//         y = 20;
//       }
//     });

//     pdf.save(`${emp.name}_Presence.pdf`);
//   };

// //   // 📌 Group data
//   const employeeTimelines = useMemo(() => {
//     const grouped = {};

//     presenceHistory.forEach((record) => {
//       const name = record.employeeName || record.name || "Unknown";

//       if (!grouped[name]) {
//         grouped[name] = {
//           name,
//           department: record.department || "Unknown",
//           team: record.team || "Unknown",
//           records: [],
//         };
//       }

//       grouped[name].records.push({
//         loginTime: record.loginTime || record.date,
//         logoutTime: record.logoutTime,
//         date: record.date,
//         status: record.status || "Unknown",
//         duration: record.duration || 0,
//       });
//     });

//     return Object.values(grouped);
//   }, [presenceHistory]);

//   // 📌 Filter
//   const filteredEmployees = useMemo(() => {
//     return employeeTimelines.filter((emp) =>
//       emp.name.toLowerCase().includes(filters.search.toLowerCase())
//     );
//   }, [employeeTimelines, filters]);

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>{error}</div>;

//   return (
//     <div className="presence-history-container">
//       <h2>Employee Presence History</h2>

//       {/* Filters */}
//       <input
//         type="text"
//         placeholder="Search employee..."
//         value={filters.search}
//         onChange={(e) =>
//           setFilters({ ...filters, search: e.target.value })
//         }
//       />

//       <button onClick={refreshData}>Refresh</button>

//       {/* Cards */}
//       <div className="timelines-grid">
//         {filteredEmployees.map((emp) => (
//           <div key={emp.name} className="employee-card">
//             <h3>{emp.name}</h3>
//             <p>Department: {emp.department}</p>
//             <p>Team: {emp.team}</p>

//             {/* Buttons */}
//             <div className="card-actions">
//               <button
//                 onClick={() =>
//                   setSelectedEmployee(
//                     selectedEmployee === emp.name ? null : emp.name
//                   )
//                 }
//               >
//                 View Logs
//               </button>

//               <button onClick={() => downloadEmployeePDF(emp)}>
//                 Download
//               </button>
//             </div>

//             {/* Logs */}
//             {selectedEmployee === emp.name && (
//               <div className="timeline-details">
//                 {emp.records.map((rec, i) => (
//                   <div key={i} className="record-item">
//                     <p>
//                       <strong>Date:</strong>{" "}
//                       {new Date(rec.loginTime).toLocaleDateString()}
//                     </p>
//                     <p>
//                       <strong>In:</strong>{" "}
//                       {rec.loginTime
//                         ? new Date(rec.loginTime).toLocaleTimeString()
//                         : "N/A"}
//                     </p>
//                     <p>
//                       <strong>Out:</strong>{" "}
//                       {rec.logoutTime
//                         ? new Date(rec.logoutTime).toLocaleTimeString()
//                         : "N/A"}
//                     </p>
//                     <p>Status: {rec.status}</p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PresenceHistory;
import React, { useState, useEffect, useMemo } from "react";
import API from "../services/api";
import jsPDF from "jspdf";
import "./PresenceHistory.css";

const PresenceHistory = () => {
  const [presenceHistory, setPresenceHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
  });

  useEffect(() => {
    fetchPresenceHistory();
  }, []);

  const fetchPresenceHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get("/presence");

      if (res.data && Array.isArray(res.data)) {
        setPresenceHistory(res.data);
      } else {
        setError("Invalid data format");
      }
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // ✅ PDF Download
  const downloadEmployeePDF = (emp) => {
    const pdf = new jsPDF();

    pdf.setFontSize(16);
    pdf.text(`Employee: ${emp.name}`, 20, 20);
    pdf.text(`Department: ${emp.department}`, 20, 30);
    pdf.text(`Team: ${emp.team}`, 20, 40);

    let y = 55;

    emp.records.forEach((rec, i) => {
      const date = rec.loginTime
        ? new Date(rec.loginTime).toLocaleDateString()
        : "N/A";

      const inTime = rec.loginTime
        ? new Date(rec.loginTime).toLocaleTimeString()
        : "N/A";

      const outTime = rec.logoutTime
        ? new Date(rec.logoutTime).toLocaleTimeString()
        : "N/A";

      pdf.text(
        `${i + 1}. ${date} | In: ${inTime} | Out: ${outTime} | ${rec.status}`,
        20,
        y
      );

      y += 10;

      if (y > 280) {
        pdf.addPage();
        y = 20;
      }
    });

    pdf.save(`${emp.name}_Presence.pdf`);
  };

  // ✅ Group Data
  const employeeTimelines = useMemo(() => {
    const grouped = {};

    presenceHistory.forEach((record) => {
      const name = record.employeeName || record.name || "Unknown";

      if (!grouped[name]) {
        grouped[name] = {
          name,
          department: record.department || "Unknown",
          team: record.team || "Unknown",
          records: [],
        };
      }

      grouped[name].records.push({
        loginTime: record.loginTime || record.date,
        logoutTime: record.logoutTime,
        status: record.status || "Unknown",
      });
    });

    return Object.values(grouped);
  }, [presenceHistory]);

  // ✅ Filter
  const filteredEmployees = useMemo(() => {
    return employeeTimelines.filter((emp) =>
      emp.name.toLowerCase().includes(filters.search.toLowerCase())
    );
  }, [employeeTimelines, filters]);

  if (loading) {
    return <div className="loading-message">Loading...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="presence-history-container">
      <h2>Employee Presence History</h2>

      {/* 🔍 Filters */}
      <div className="history-filters">
        <input
          type="text"
          placeholder="Search employee..."
          value={filters.search}
          onChange={(e) =>
            setFilters({ ...filters, search: e.target.value })
          }
          className="filter-input"
        />

        <button onClick={fetchPresenceHistory}>
          🔄 Refresh
        </button>
      </div>

      {/* 🧾 Cards */}
      <div className="timelines-grid">
        {filteredEmployees.map((emp) => (
          <div
            key={emp.name}
            className="employee-timeline-card"
          >
            {/* Header */}
            <div className="timeline-header">
              <h3>{emp.name}</h3>
              <span className="record-count">
                {emp.records.length} days
              </span>
            </div>

            <p className="timeline-info">
              Department: {emp.department}
            </p>

            <p className="timeline-info">
              Team: {emp.team}
            </p>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() =>
                  setSelectedEmployee(
                    selectedEmployee === emp.name ? null : emp.name
                  )
                }
              >
                View Logs
              </button>

              <button onClick={() => downloadEmployeePDF(emp)}>
                Download
              </button>
            </div>

            {/* Logs */}
            {selectedEmployee === emp.name && (
              <div className="timeline-details">
                <div className="records-list">
                  {emp.records.map((rec, i) => (
                    <div key={i} className="record-item">
                      <div className="record-date">
                        {rec.loginTime
                          ? new Date(rec.loginTime).toLocaleDateString()
                          : "N/A"}
                      </div>

                      <div className="record-status">
                        <span
                          className={`badge ${
                            rec.status === "Office"
                              ? "office"
                              : "remote"
                          }`}
                        >
                          {rec.status}
                        </span>
                      </div>

                      <div className="record-times">
                        <p>
                          In:{" "}
                          {rec.loginTime
                            ? new Date(rec.loginTime).toLocaleTimeString()
                            : "N/A"}
                        </p>
                        <p>
                          Out:{" "}
                          {rec.logoutTime
                            ? new Date(rec.logoutTime).toLocaleTimeString()
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="empty-message">
          No records found
        </div>
      )}
    </div>
  );
};

export default PresenceHistory;