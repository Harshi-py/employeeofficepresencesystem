import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5203/api",
});

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6ImFkbWluIiwicm9sZSI6IkFkbWluIiwianRpIjoiMzg1NzNkYzEtZjdhYi00ZmQ5LWJjMGUtZjM0MmQ5MjE3NDVhIiwibmJmIjoxNzc1NDUxNTA5LCJleHAiOjE3NzU0NTg3MDksImlhdCI6MTc3NTQ1MTUwOSwiaXNzIjoib2ZmaWNlLWFwcCIsImF1ZCI6Im9mZmljZS1hcHAifQ.tOmv-vdqw53BOxgU4yhe0OnhWSktxC_s3n0j14uvl6A";
API.interceptors.request.use((req) => {
  req.headers.Authorization = `Bearer ${TOKEN}`;
  return req;
});

export default API;