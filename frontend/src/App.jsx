import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/authenticate/login";
import Signup from "./components/authenticate/signup";
import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import Companies from "./components/recruiterDashBoard/Companies";
import CreateCompany from "./components/recruiterDashBoard/CreateCompany";
import CompanySetUp from "./components/recruiterDashBoard/CompanySetUp";
import CompanyJobs from "./components/recruiterDashBoard/CompanyJobs";
import ApplicantsPage from "./components/recruiterDashBoard/ApplicantsPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/browse" element={<Browse />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/description/:id" element={<JobDescription />} />

        {/* recruiter routes */}

        <Route
          path="/recruiter/companies"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <Companies />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create/company"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <CreateCompany />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company/:id"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <CompanySetUp />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company/:companyId/jobs"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <CompanyJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/job/:jobId/applicant"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <ApplicantsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
