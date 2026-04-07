/**
 * Convert array of objects to CSV string
 */
export const convertToCSV = (data) => {
  if (!data || data.length === 0) {
    return "";
  }

  const headers = Object.keys(data[0]);
  const csvHeaders = headers.join(",");

  const csvRows = data.map((row) => {
    return headers
      .map((header) => {
        const value = row[header];
        // Escape quotes and wrap in quotes if contains comma or quotes
        const escaped =
          value === null || value === undefined
            ? ""
            : String(value).replace(/"/g, '""');
        return /[,"\n]/.test(escaped) ? `"${escaped}"` : escaped;
      })
      .join(",");
  });

  return [csvHeaders, ...csvRows].join("\n");
};

/**
 * Download CSV file
 */
export const downloadCSV = (data, filename = "export") => {
  const csv = convertToCSV(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${new Date().getTime()}.csv`);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Prepare employee data for CSV export
 */
export const prepareEmployeeDataForExport = (employees) => {
  return employees.map((emp) => ({
    Date: emp.recordDate || emp.date || "-",
    Name: emp.name || "N/A",
    Department: emp.department || "N/A",
    Team: emp.team || "N/A",
    Designation: emp.designation || "N/A",
    Status: emp.status || "N/A",
    "First Login": emp.firstLogin || "-",
    "Last Logout": emp.lastLogout || "-",
    "Duration (hrs)": emp.duration || "-",
    "IP Address": emp.ipAddress || "-",
    "MAC Address": emp.macAddress || "-",
    "Host Name": emp.hostName || "-",
  }));
};

/**
 * Prepare detailed employee sessions for CSV export
 */
export const prepareDetailedSessionData = (employees) => {
  const sessions = [];

  employees.forEach((emp) => {
    if (emp.sessions && emp.sessions.length > 0) {
      emp.sessions.forEach((session, index) => {
        sessions.push({
          Date: emp.recordDate || emp.date || "-",
          "Employee Name": emp.name,
          Department: emp.department,
          Team: emp.team,
          "Session #": index + 1,
          "Login Time": session.loginTime || "-",
          "Logout Time": session.logoutTime || "-",
          Duration: session.duration || "-",
          "IP Address": emp.ipAddress || "-",
          "MAC Address": emp.macAddress || "-",
          "Host Name": emp.hostName || "-",
        });
      });
    } else {
      sessions.push({
        Date: emp.recordDate || emp.date || "-",
        "Employee Name": emp.name,
        Department: emp.department,
        Team: emp.team,
        "Session #": 1,
        "Login Time": emp.firstLogin || "-",
        "Logout Time": emp.lastLogout || "-",
        Duration: emp.duration || "-",
        "IP Address": emp.ipAddress || "-",
        "MAC Address": emp.macAddress || "-",
        "Host Name": emp.hostName || "-",
      });
    }
  });

  return sessions;
};
