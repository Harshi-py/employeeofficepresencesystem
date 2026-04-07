import { useState, useEffect, useCallback } from "react";
import API from "../services/api";
import { processPresenceRecords } from "../utils/employeeMapping";

export const usePresenceData = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [previousCount, setPreviousCount] = useState(0);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all presence data (not just today's)
      console.log("🔄 Fetching all presence data from API...");
      const startTime = Date.now();
      
      const res = await API.get("/presence", {
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        },
        params: {
          _t: Date.now() // Cache busting parameter
        }
      });
      console.log(`✅ API Response received in ${Date.now() - startTime}ms`);
      console.log("📊 Raw API Response length:", res.data?.length || 0);
      console.log("📋 First few records:", res.data?.slice(0, 3));
      
      const formatted = processPresenceRecords(res.data);
      console.log("🔧 Processed employee data length:", formatted?.length || 0);
      console.log("👥 Processed data sample:", formatted?.slice(0, 2));
      
      // Check if data has changed
      if (formatted.length !== previousCount && previousCount > 0) {
        console.log(`📈 Data updated! Previous: ${previousCount}, Current: ${formatted.length}`);
      }
      
      setPreviousCount(formatted.length);
      setEmployees(formatted);
      setLastRefresh(new Date());
      console.log("✅ Data refresh completed at:", new Date().toLocaleString());
    } catch (err) {
      setError(err.message);
      console.error("❌ Error fetching presence data:", err);
      alert("Failed to load presence data from backend");
    } finally {
      setLoading(false);
    }
  }, [previousCount]);

  const refreshData = useCallback(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    employees,
    loading,
    error,
    lastRefresh,
    refreshData
  };
};