// import React, { useState } from "react";
// import { usePresenceData } from "../hooks/usePresenceData";
// import Navbar from "../components/Navbar";
// import {
//   downloadCSV,
//   prepareEmployeeDataForExport,
//   prepareDetailedSessionData,
// } from "../utils/downloadUtils";
// import "./Reports.css";

// const Reports = ({ setIsAuthenticated }) => {
//   const { employees, loading, refreshData } = usePresenceData();
//   const [selectedEmployees, setSelectedEmployees] = useState([]);
//   const [filters, setFilters] = useState({
//     search: "",
//     department: "",
//     team: "",
//     status: "",
//     fromDate: "",
//     toDate: "",
//   });

//   // Filter employees based on filter criteria (show all historical records)
//   const filteredEmployees = employees.filter((emp) => {
//     const matchesSearch = emp.name
//       .toLowerCase()
//       .includes(filters.search.toLowerCase());
//     const matchesDepartment =
//       !filters.department || emp.department === filters.department;
//     const matchesTeam = !filters.team || emp.team === filters.team;
//     const matchesStatus = !filters.status || emp.status === filters.status;

//     const recordDate = emp.recordDate;
//     const matchesDate =
//       (!filters.fromDate || recordDate >= filters.fromDate) &&
//       (!filters.toDate || recordDate <= filters.toDate);

//     return (
//       matchesSearch &&
//       matchesDepartment &&
//       matchesTeam &&
//       matchesStatus &&
//       matchesDate
//     );
//   });

//   // Handle employee selection for checkbox (use name + date as unique key)
//   const handleSelectEmployee = (employeeKey) => {
//     setSelectedEmployees((prev) => {
//       if (prev.includes(employeeKey)) {
//         return prev.filter((key) => key !== employeeKey);
//       } else {
//         return [...prev, employeeKey];
//       }
//     });
//   };

//   // Handle select all
//   const handleSelectAll = () => {
//     if (selectedEmployees.length === filteredEmployees.length) {
//       setSelectedEmployees([]);
//     } else {
//       setSelectedEmployees(
//         filteredEmployees.map((emp) => `${emp.name}_${emp.recordDate}`)
//       );
//     }
//   };

//   // Download all employees
//   const handleDownloadAll = () => {
//     if (employees.length === 0) {
//       alert("No employee data available to download");
//       return;
//     }
//     const dataToExport = prepareEmployeeDataForExport(employees);
//     downloadCSV(dataToExport, "all_employees");
//   };

//   // Download filtered employees
//   const handleDownloadFiltered = () => {
//     if (filteredEmployees.length === 0) {
//       alert("No filtered employee data available to download");
//       return;
//     }
//     const dataToExport = prepareEmployeeDataForExport(filteredEmployees);
//     downloadCSV(dataToExport, "filtered_employees");
//   };

//   // Download selected employees
//   const handleDownloadSelected = () => {
//     if (selectedEmployees.length === 0) {
//       alert("Please select at least one employee");
//       return;
//     }
//     const selected = employees.filter((emp) =>
//       selectedEmployees.includes(`${emp.name}_${emp.recordDate}`)
//     );
//     const dataToExport = prepareEmployeeDataForExport(selected);
//     downloadCSV(dataToExport, "selected_employees");
//   };

//   // Download detailed sessions
//   const handleDownloadDetailedSessions = () => {
//     if (filteredEmployees.length === 0) {
//       alert("No employee data available to download");
//       return;
//     }
//     const dataToExport = prepareDetailedSessionData(filteredEmployees);
//     downloadCSV(dataToExport, "detailed_sessions");
//   };

//   // Get unique values for filters
//   const departments = [...new Set(employees.map((e) => e.department).filter(Boolean))];
//   const teams = [...new Set(employees.map((e) => e.team).filter(Boolean))];

//   return (
//     <div className="reports-page">
//       <Navbar setIsAuthenticated={setIsAuthenticated} />

//       <div className="reports-container">
//         <h1>Employee Presence Reports</h1>

//         <div className="reports-section">
//           {/* Filters */}
//           <div className="filters-section">
//             <h2>Filter Data</h2>
//             <div className="filters-grid">
//               <input
//                 type="text"
//                 placeholder="Search employee..."
//                 value={filters.search}
//                 onChange={(e) =>
//                   setFilters({ ...filters, search: e.target.value })
//                 }
//                 className="filter-input"
//               />

//               <select
//                 value={filters.department}
//                 onChange={(e) =>
//                   setFilters({ ...filters, department: e.target.value })
//                 }
//                 className="filter-input"
//               >
//                 <option value="">All Departments</option>
//                 {departments.map((dept, index) => (
//                   <option key={index} value={dept}>
//                     {dept}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 value={filters.team}
//                 onChange={(e) =>
//                   setFilters({ ...filters, team: e.target.value })
//                 }
//                 className="filter-input"
//               >
//                 <option value="">All Teams</option>
//                 {teams.map((team, index) => (
//                   <option key={index} value={team}>
//                     {team}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 value={filters.status}
//                 onChange={(e) =>
//                   setFilters({ ...filters, status: e.target.value })
//                 }
//                 className="filter-input"
//               >
//                 <option value="">All Status</option>
//                 <option value="Office">Office</option>
//                 <option value="Remote">Remote</option>
//               </select>

//               <input
//                 type="date"
//                 value={filters.fromDate}
//                 onChange={(e) =>
//                   setFilters({ ...filters, fromDate: e.target.value })
//                 }
//                 className="filter-input"
//               />

//               <input
//                 type="date"
//                 value={filters.toDate}
//                 onChange={(e) =>
//                   setFilters({ ...filters, toDate: e.target.value })
//                 }
//                 className="filter-input"
//               />

//               <button
//                 onClick={() =>
//                   setFilters({
//                     search: "",
//                     department: "",
//                     team: "",
//                     status: "",
//                     fromDate: "",
//                     toDate: "",
//                   })
//                 }
//                 className="btn btn-reset"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           </div>

//           {/* Download Options */}
//           <div className="download-section">
//             <h2>Download Options</h2>
//             <div className="button-group">
//               <button
//                 onClick={() => {
//                   refreshData();
//                 }}
//                 className="btn btn-primary"
//                 disabled={loading}
//               >
//                 {loading ? "Loading..." : "Load Data"}
//               </button>

//               <button
//                 onClick={handleDownloadAll}
//                 className="btn btn-success"
//                 disabled={employees.length === 0}
//               >
//                 📥 Download All Employees
//               </button>

//               <button
//                 onClick={handleDownloadFiltered}
//                 className="btn btn-info"
//                 disabled={filteredEmployees.length === 0}
//               >
//                 📥 Download Filtered Data ({filteredEmployees.length})
//               </button>

//               <button
//                 onClick={handleDownloadDetailedSessions}
//                 className="btn btn-warning"
//                 disabled={filteredEmployees.length === 0}
//               >
//                 📥 Download Detailed Sessions
//               </button>
//             </div>
//           </div>

//           {/* Employees List with Selection */}
//           <div className="employees-section">
//             <div className="employees-header">
//               <h2>
//                 Employees ({filteredEmployees.length} of {employees.length})
//               </h2>
//               <div className="selection-actions">
//                 <label className="select-all-label">
//                   <input
//                     type="checkbox"
//                     checked={
//                       selectedEmployees.length ===
//                       filteredEmployees.length &&
//                       filteredEmployees.length > 0
//                     }
//                     onChange={handleSelectAll}
//                   />
//                   Select All
//                 </label>
//                 <button
//                   onClick={handleDownloadSelected}
//                   className="btn btn-secondary"
//                   disabled={selectedEmployees.length === 0}
//                 >
//                   📥 Download Selected ({selectedEmployees.length})
//                 </button>
//               </div>
//             </div>

//             <div className="employees-list">
//               {filteredEmployees.length > 0 ? (
//                 filteredEmployees.map((emp) => (
//                   <div key={`${emp.name}_${emp.recordDate}`} className="employee-card">
//                     <label className="employee-checkbox">
//                       <input
//                         type="checkbox"
//                         checked={selectedEmployees.includes(`${emp.name}_${emp.recordDate}`)}
//                         onChange={() => handleSelectEmployee(`${emp.name}_${emp.recordDate}`)}
//                       />
//                     </label>
//                     <div className="employee-info">
//                       <h3>{emp.name}</h3>
//                       <p className="info-detail">
//                         <strong>Date:</strong> {emp.recordDate}
//                       </p>
//                       <p className="info-detail">
//                         <strong>Department:</strong> {emp.department || "N/A"}
//                       </p>
//                       <p className="info-detail">
//                         <strong>Team:</strong> {emp.team || "N/A"}
//                       </p>
//                       <p className="info-detail">
//                         <strong>Status:</strong>{" "}
//                         <span
//                           className={`status-badge ${
//                             emp.status === "Office"
//                               ? "online"
//                               : "offline"
//                           }`}
//                         >
//                           {emp.status}
//                         </span>
//                       </p>
//                       <p className="info-detail">
//                         <strong>Duration:</strong>{" "}
//                         {emp.duration ? `${emp.duration} hrs` : "-"}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="empty-state">
//                   {employees.length === 0
//                     ? "Click 'Load Data' to fetch employee data"
//                     : "No employees match the selected filters"}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Reports;
import React, { useState } from "react";
import { usePresenceData } from "../hooks/usePresenceData";
import Navbar from "../components/Navbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./Reports.css";

const Reports = ({ setIsAuthenticated }) => {
  const { employees, loading, refreshData } = usePresenceData();
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    department: "",
    team: "",
    status: "",
    fromDate: "",
    toDate: "",
  });

  // ✅ Filter logic
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name
      .toLowerCase()
      .includes(filters.search.toLowerCase());

    const matchesDepartment =
      !filters.department || emp.department === filters.department;

    const matchesTeam =
      !filters.team || emp.team === filters.team;

    const matchesStatus =
      !filters.status || emp.status === filters.status;

    const recordDate = emp.recordDate;

    const matchesDate =
      (!filters.fromDate || recordDate >= filters.fromDate) &&
      (!filters.toDate || recordDate <= filters.toDate);

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesTeam &&
      matchesStatus &&
      matchesDate
    );
  });

  // ✅ PDF Generator
  const downloadPDF = (data, fileName) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Employee Presence Report", 14, 15);

    const columns = ["Name", "Department", "Team", "Status", "Date", "Duration"];

    const rows = data.map((emp) => [
      emp.name,
      emp.department || "N/A",
      emp.team || "N/A",
      emp.status,
      emp.recordDate,
      emp.duration ? `${emp.duration} hrs` : "-"
    ]);

    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 20,
    });

    doc.save(`${fileName}.pdf`);
  };

  // ✅ Selection logic
  const handleSelectEmployee = (employeeKey) => {
    setSelectedEmployees((prev) =>
      prev.includes(employeeKey)
        ? prev.filter((key) => key !== employeeKey)
        : [...prev, employeeKey]
    );
  };

  const handleSelectAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(
        filteredEmployees.map((emp) => `${emp.name}_${emp.recordDate}`)
      );
    }
  };

  // ✅ Download handlers (PDF)
  const handleDownloadAll = () => {
    if (employees.length === 0) {
      alert("No employee data available");
      return;
    }
    downloadPDF(employees, "all_employees");
  };

  const handleDownloadFiltered = () => {
    if (filteredEmployees.length === 0) {
      alert("No filtered data available");
      return;
    }
    downloadPDF(filteredEmployees, "filtered_employees");
  };

  const handleDownloadSelected = () => {
    if (selectedEmployees.length === 0) {
      alert("Select at least one employee");
      return;
    }

    const selected = employees.filter((emp) =>
      selectedEmployees.includes(`${emp.name}_${emp.recordDate}`)
    );

    downloadPDF(selected, "selected_employees");
  };

  const handleDownloadDetailedSessions = () => {
    if (filteredEmployees.length === 0) {
      alert("No data available");
      return;
    }

    downloadPDF(filteredEmployees, "detailed_sessions");
  };

  // ✅ Filter dropdown data
  const departments = [
    ...new Set(employees.map((e) => e.department).filter(Boolean)),
  ];
  const teams = [
    ...new Set(employees.map((e) => e.team).filter(Boolean)),
  ];

  return (
    <div className="reports-page">
      <Navbar setIsAuthenticated={setIsAuthenticated} />

      <div className="reports-container">
        <h1>Employee Presence Reports</h1>

        {/* Filters */}
        <div className="filters-section">
          <h2>Filter Data</h2>
          <div className="filters-grid">

            <input
              type="text"
              placeholder="Search employee..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="filter-input"
            />

            <select
              value={filters.department}
              onChange={(e) =>
                setFilters({ ...filters, department: e.target.value })
              }
              className="filter-input"
            >
              <option value="">All Departments</option>
              {departments.map((dept, i) => (
                <option key={i} value={dept}>{dept}</option>
              ))}
            </select>

            <select
              value={filters.team}
              onChange={(e) =>
                setFilters({ ...filters, team: e.target.value })
              }
              className="filter-input"
            >
              <option value="">All Teams</option>
              {teams.map((team, i) => (
                <option key={i} value={team}>{team}</option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
              className="filter-input"
            >
              <option value="">All Status</option>
              <option value="Office">Office</option>
              <option value="Remote">Remote</option>
            </select>

            <input
              type="date"
              value={filters.fromDate}
              onChange={(e) =>
                setFilters({ ...filters, fromDate: e.target.value })
              }
              className="filter-input"
            />

            <input
              type="date"
              value={filters.toDate}
              onChange={(e) =>
                setFilters({ ...filters, toDate: e.target.value })
              }
              className="filter-input"
            />

            <button
              onClick={() =>
                setFilters({
                  search: "",
                  department: "",
                  team: "",
                  status: "",
                  fromDate: "",
                  toDate: "",
                })
              }
              className="btn btn-reset"
            >
              Clear Filters
            </button>

          </div>
        </div>

        {/* Download Buttons */}
        <div className="download-section">
          <h2>Download Options</h2>
          <div className="button-group">

            <button
              onClick={refreshData}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Loading..." : "Load Data"}
            </button>

            <button onClick={handleDownloadAll} className="btn btn-success">
              📄 Download All Employees
            </button>

            <button onClick={handleDownloadFiltered} className="btn btn-info">
              📄 Download Filtered ({filteredEmployees.length})
            </button>

            <button onClick={handleDownloadDetailedSessions} className="btn btn-warning">
              📄 Download Detailed
            </button>

          </div>
        </div>

        {/* Employees */}
        <div className="employees-section">

          <div className="employees-header">
            <h2>
              Employees ({filteredEmployees.length} of {employees.length})
            </h2>

            <div className="selection-actions">
              <label>
                <input
                  type="checkbox"
                  checked={
                    selectedEmployees.length === filteredEmployees.length &&
                    filteredEmployees.length > 0
                  }
                  onChange={handleSelectAll}
                />
                Select All
              </label>

              <button
                onClick={handleDownloadSelected}
                className="btn btn-secondary"
                disabled={selectedEmployees.length === 0}
              >
                📄 Download Selected ({selectedEmployees.length})
              </button>
            </div>
          </div>

          <div className="employees-list">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <div key={`${emp.name}_${emp.recordDate}`} className="employee-card">

                  <input
                    type="checkbox"
                    checked={selectedEmployees.includes(`${emp.name}_${emp.recordDate}`)}
                    onChange={() =>
                      handleSelectEmployee(`${emp.name}_${emp.recordDate}`)
                    }
                  />

                  <div className="employee-info">
                    <h3>{emp.name}</h3>
                    <p><strong>Date:</strong> {emp.recordDate}</p>
                    <p><strong>Department:</strong> {emp.department || "N/A"}</p>
                    <p><strong>Team:</strong> {emp.team || "N/A"}</p>
                    <p><strong>Status:</strong> {emp.status}</p>
                    <p><strong>Duration:</strong> {emp.duration ? `${emp.duration} hrs` : "-"}</p>
                  </div>

                </div>
              ))
            ) : (
              <div className="empty-state">
                {employees.length === 0
                  ? "Click 'Load Data'"
                  : "No data found"}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Reports;