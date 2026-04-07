import API from "./api";

export const loginUser = (data) => API.post("/auth/login", data);

export const getEmployees = (filters) =>
  API.get("/employee", { params: filters });

// Fetch presence data (current day or specific date)
export const getPresenceData = (date) =>
  API.get("/presence", { params: date ? { date } : {} });

// Fetch all presence history logs
export const getPresenceHistory = () =>
  API.get("/logs/all");

// Fetch employee's personal history
export const getMyPresenceHistory = (employeeName) =>
  API.get("/logs/my", { params: { name: employeeName } });

// Fetch presence reports summary
export const getPresenceReports = () =>
  API.get("/presence/reports");