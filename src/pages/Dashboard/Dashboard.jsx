// import React, {
//   useMemo,
//   useState,
//   useEffect,
// } from "react";
// import { usePresenceData } from "../../hooks/usePresenceData";

// import Navbar from "../../components/Navbar";
// import SummaryCards from "../../components/SummaryCards";
// import FiltersPanel from "../../components/FilterPanel";
// import EmployeeTable from "../../components/EmployeeTable";
// import Charts from "../../components/Charts";
// import EmployeeDetailsModal from "../../components/EmployeeDetailsModal";

// import "./Dashboard.css";

// const Dashboard = ({ setIsAuthenticated }) => {
//   const { employees, loading, lastRefresh, refreshData } = usePresenceData();
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [viewMode, setViewMode] = useState("current"); // "current" or "all"

//   const [filters, setFilters] = useState({
//   search: "",
//   department: "",
//   team: "",
//   company: "",
//   fromDate: "",
//   toDate: "",
//   status: ""
// });

//   // Auto-refresh every 2 minutes
//   useEffect(() => {
//     const interval = setInterval(() => {
//       console.log("🔄 Auto-refreshing data...");
//       refreshData();
//     }, 2 * 60 * 1000); // 2 minutes

//     return () => clearInterval(interval);
//   }, [refreshData]);

//   const departments = useMemo(
//     () => [...new Set(employees.map((e) => e.department).filter(Boolean))],
//     [employees]
//   );

//   const teams = useMemo(
//     () => [...new Set(employees.map((e) => e.team).filter(Boolean))],
//     [employees]
//   );

//   const filteredEmployees = useMemo(() => {
//     console.log("🎯 Starting filtering with", employees.length, "employees, viewMode:", viewMode);
    
//     // First, filter by date range and other criteria
//     let filtered = employees.filter((emp) => {
//       const matchesSearch = emp.name
//         .toLowerCase()
//         .includes(filters.search.toLowerCase());

//       const matchesDepartment =
//         !filters.department || emp.department === filters.department;

//       const matchesTeam =
//         !filters.team || emp.team === filters.team;

//       const matchesStatus =
//         !filters.status || emp.status === filters.status;

//       const recordDate = emp.recordDate;
//       const matchesDate =
//         (!filters.fromDate || recordDate >= filters.fromDate) &&
//         (!filters.toDate || recordDate <= filters.toDate);

//       const passes = (
//         matchesSearch &&
//         matchesDepartment &&
//         matchesTeam &&
//         matchesStatus &&
//         matchesDate
//       );

//       return passes;
//     });

//     console.log("🔍 Filtered records before grouping:", filtered.length);

//     if (viewMode === "all") {
//       // Show all records
//       console.log("📋 Showing all records:", filtered.length);
//       return filtered;
//     } else {
//       // Group by employee name and get the most recent record for each (current status view)
//       const employeeMap = new Map();

//       filtered.forEach((emp) => {
//         const existing = employeeMap.get(emp.name);
//         if (!existing || new Date(emp.date) > new Date(existing.date)) {
//           employeeMap.set(emp.name, emp);
//         }
//       });

//       const uniqueEmployees = Array.from(employeeMap.values());
//       console.log("👥 Unique employees after grouping:", uniqueEmployees.length);
//       return uniqueEmployees;
//     }
//   }, [employees, filters, viewMode]);

//   return (
//     <div className="dashboard-page">
//       <Navbar setIsAuthenticated={setIsAuthenticated} />

//       {/* Refresh Controls */}
//       <div className="refresh-controls" style={{
//         padding: "10px 20px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         backgroundColor: "#f8f9fa",
//         borderBottom: "1px solid #e9ecef"
//       }}>
//         <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
//           <button
//             onClick={refreshData}
//             disabled={loading}
//             style={{
//               padding: "8px 16px",
//               backgroundColor: loading ? "#6c757d" : "#007bff",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: loading ? "not-allowed" : "pointer",
//               fontSize: "14px"
//             }}
//           >
//             {/* {loading ? "🔄 Refreshing..." : "🔄 Refresh Data"}
//           </button>
//           <span style={{ fontSize: "14px", color: "#666" }}>
//             Total Records: {employees.length} | 
//             {viewMode === "current" ? `Unique Employees: ${filteredEmployees.length}` : `All Records: ${filteredEmployees.length}`}
//           </span>
//           <div style={{ display: "flex", gap: "5px" }}>
//             <button
//               onClick={() => setViewMode("current")}
//               style={{
//                 padding: "6px 12px",
//                 backgroundColor: viewMode === "current" ? "#007bff" : "#f8f9fa",
//                 color: viewMode === "current" ? "white" : "#333",
//                 border: "1px solid #dee2e6",
//                 borderRadius: "4px",
//                 cursor: "pointer",
//                 fontSize: "12px"
//               }}
//             >
//               Current Status
//             </button> */}
//             <button></button>
//               onClick={() => setViewMode("all")}
//               style={{
//                 padding: "6px 12px",
//                 backgroundColor: viewMode === "all" ? "#007bff" : "#f8f9fa",
//                 color: viewMode === "all" ? "white" : "#333",
//                 border: "1px solid #dee2e6",
//                 borderRadius: "4px",
//                 cursor: "pointer",
//                 fontSize: "12px"
//               }}
//             >
//               All Records
//             </button>
//           </div>
//           <span style={{ fontSize: "12px", color: "#28a745" }}>
//             🔄 Auto-refresh: ON (every 2 min)
//           </span>
//         </div>
//         <div style={{ fontSize: "12px", color: "#6c757d" }}>
//           Last updated: {lastRefresh.toLocaleString()}
//         </div>
//       </div>

//       <SummaryCards employees={filteredEmployees} />

//       <FiltersPanel
//         filters={filters}
//         setFilters={setFilters}
//         departments={departments}
//         teams={teams}
//       />

//       {loading ? (
//         <div className="loading-card">
//           Loading employee presence data...
//         </div>
//       ) : (
//         <>
//           <EmployeeTable
//             employees={filteredEmployees}
//             onRowClick={setSelectedEmployee}
//             showDateColumn={viewMode === "all"}
//           />

//           <Charts presenceRecords={filteredEmployees} />
//         </>
//       )}

//       {selectedEmployee && (
//         <EmployeeDetailsModal
//           employee={selectedEmployee}
//           onClose={() => setSelectedEmployee(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;
// import React, {
//   useMemo,
//   useState,
//   useEffect,
// } from "react";
// import { usePresenceData } from "../../hooks/usePresenceData";

// import Navbar from "../../components/Navbar";
// import SummaryCards from "../../components/SummaryCards";
// import FiltersPanel from "../../components/FilterPanel";
// import EmployeeTable from "../../components/EmployeeTable";
// import Charts from "../../components/Charts";
// import EmployeeDetailsModal from "../../components/EmployeeDetailsModal";

// import "./Dashboard.css";

// const Dashboard = ({ setIsAuthenticated }) => {
//   const { employees, loading, lastRefresh, refreshData } = usePresenceData();
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [viewMode, setViewMode] = useState("current");

//   const [filters, setFilters] = useState({
//     search: "",
//     department: "",
//     team: "",
//     company: "",
//     fromDate: "",
//     toDate: "",
//     status: ""
//   });

//   // ✅ Auto-refresh (no UI, runs silently)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       refreshData();
//     }, 2 * 60 * 1000);

//     return () => clearInterval(interval);
//   }, [refreshData]);

//   // ✅ Get unique departments
//   const departments = useMemo(
//     () => [...new Set(employees.map((e) => e.department).filter(Boolean))],
//     [employees]
//   );

//   // ✅ Get unique teams
//   const teams = useMemo(
//     () => [...new Set(employees.map((e) => e.team).filter(Boolean))],
//     [employees]
//   );

//   // ✅ Filtering logic
//   const filteredEmployees = useMemo(() => {
//     let filtered = employees.filter((emp) => {
//       const matchesSearch = emp.name
//         .toLowerCase()
//         .includes(filters.search.toLowerCase());

//       const matchesDepartment =
//         !filters.department || emp.department === filters.department;

//       const matchesTeam =
//         !filters.team || emp.team === filters.team;

//       const matchesStatus =
//         !filters.status || emp.status === filters.status;

//       const recordDate = emp.recordDate;

//       const matchesDate =
//         (!filters.fromDate || recordDate >= filters.fromDate) &&
//         (!filters.toDate || recordDate <= filters.toDate);

//       return (
//         matchesSearch &&
//         matchesDepartment &&
//         matchesTeam &&
//         matchesStatus &&
//         matchesDate
//       );
//     });

//     // ✅ Show latest record per employee (current view)
//     if (viewMode === "current") {
//       const employeeMap = new Map();

//       filtered.forEach((emp) => {
//         const existing = employeeMap.get(emp.name);
//         if (!existing || new Date(emp.date) > new Date(existing.date)) {
//           employeeMap.set(emp.name, emp);
//         }
//       });

//       return Array.from(employeeMap.values());
//     }

//     return filtered;
//   }, [employees, filters, viewMode]);

//   return (
//     <div className="dashboard-page">
//       <Navbar setIsAuthenticated={setIsAuthenticated} />

//       <SummaryCards employees={filteredEmployees} />

//       <FiltersPanel
//         filters={filters}
//         setFilters={setFilters}
//         departments={departments}
//         teams={teams}
//       />

//       {loading ? (
//         <div className="loading-card">
//           Loading employee presence data...
//         </div>
//       ) : (
//         <>
//           <EmployeeTable
//             employees={filteredEmployees}
//             onRowClick={setSelectedEmployee}
//             showDateColumn={viewMode === "all"}
//           />

//           <Charts presenceRecords={filteredEmployees} />
//         </>
//       )}

//       {selectedEmployee && (
//         <EmployeeDetailsModal
//           employee={selectedEmployee}
//           onClose={() => setSelectedEmployee(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default Dashboard;
import React, {
  useMemo,
  useState,
  useEffect,
  useRef
} from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import { usePresenceData } from "../../hooks/usePresenceData";

import Navbar from "../../components/Navbar";
import SummaryCards from "../../components/SummaryCards";
import FiltersPanel from "../../components/FilterPanel";
import EmployeeTable from "../../components/EmployeeTable";
import Charts from "../../components/Charts";
import EmployeeDetailsModal from "../../components/EmployeeDetailsModal";

import "./Dashboard.css";

const Dashboard = ({ setIsAuthenticated }) => {
  const { employees, loading, refreshData } = usePresenceData();
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [viewMode, setViewMode] = useState("current");

  const dashboardRef = useRef(); // ✅ important

  const [filters, setFilters] = useState({
    search: "",
    department: "",
    team: "",
    company: "",
    fromDate: "",
    toDate: "",
    status: ""
  });

  // ✅ AUTO REFRESH
  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 2 * 60 * 1000);

    return () => clearInterval(interval);
  }, [refreshData]);

  // ✅ UNIQUE DATA
  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department).filter(Boolean))],
    [employees]
  );

  const teams = useMemo(
    () => [...new Set(employees.map((e) => e.team).filter(Boolean))],
    [employees]
  );

  // ✅ FILTER
  const filteredEmployees = useMemo(() => {
    let filtered = employees.filter((emp) => {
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

    if (viewMode === "current") {
      const employeeMap = new Map();

      filtered.forEach((emp) => {
        const existing = employeeMap.get(emp.name);
        if (!existing || new Date(emp.recordDate) > new Date(existing.recordDate)) {
          employeeMap.set(emp.name, emp);
        }
      });

      return Array.from(employeeMap.values());
    }

    return filtered;
  }, [employees, filters, viewMode]);

  // ✅ PDF DOWNLOAD (FINAL WORKING)
  const downloadPDF = async () => {
  console.log("Download started");

  const input = document.getElementById("dashboard-content");

  if (!input) {
    alert("Dashboard content not found!");
    return;
  }

  try {
    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      scrollY: -window.scrollY,   // ✅ FIX SCROLL ISSUE
      windowWidth: document.body.scrollWidth
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 295;

    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    // ✅ FIRST PAGE
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // ✅ MULTIPLE PAGES
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("Dashboard.pdf");

    console.log("Download complete");

  } catch (error) {
    console.error("PDF Error:", error);
    alert("Failed to generate PDF");
  }
};
  return (
    <div className="dashboard-page">

      {/* ✅ NAVBAR */}
      <Navbar
        setIsAuthenticated={setIsAuthenticated}
        onDownloadPDF={downloadPDF}
      />

      {/* ✅ WRAP CONTENT */}
      <div ref={dashboardRef} id="dashboard-content">

        <SummaryCards employees={filteredEmployees} />

        <FiltersPanel
          filters={filters}
          setFilters={setFilters}
          departments={departments}
          teams={teams}
        />

        {loading ? (
          <div className="loading-card">
            Loading employee presence data...
          </div>
        ) : (
          <>
            <EmployeeTable
              employees={filteredEmployees}
              onRowClick={setSelectedEmployee}
              showDateColumn={viewMode === "all"}
            />

            <Charts presenceRecords={filteredEmployees} />
          </>
        )}

      </div>

      {selectedEmployee && (
        <EmployeeDetailsModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;