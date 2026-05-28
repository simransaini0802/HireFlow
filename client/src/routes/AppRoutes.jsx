import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// PAGES

import Home from "../pages/Home";

import ChooseRole from "../pages/ChooseRole";

// CANDIDATE

import CandidateLogin from "../pages/Auth/CandidateLogin";

import CandidateRegister from "../pages/Auth/CandidateRegister";

import CandidateDashboard from "../pages/Candidate/Dashboard";

import BrowseJobs from "../pages/Candidate/BrowseJobs";

import AppliedJobs from "../pages/Candidate/AppliedJobs";

import Profile from "../pages/Candidate/Profile";

import ResumeAssistant from "../pages/Candidate/ResumeAssistant";

// RECRUITER

import RecruiterLogin from "../pages/Auth/RecruiterLogin";

import RecruiterRegister from "../pages/Auth/RecruiterRegister";

import RecruiterDashboard from "../pages/Recruiter/Dashboard";

import PostJob from "../pages/Recruiter/PostJob";

import ManageJobs from "../pages/Recruiter/ManageJobs";

import Applicants from "../pages/Recruiter/Applicants";

import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* ROLE */}

        <Route
          path="/choose-role"
          element={<ChooseRole />}
        />

        {/* CANDIDATE */}

        <Route
          path="/candidate-login"
          element={<CandidateLogin />}
        />

        <Route
          path="/candidate-register"
          element={<CandidateRegister />}
        />

       <Route
  path="/candidate/dashboard"
  element={
    <ProtectedRoute>
      <CandidateDashboard />
    </ProtectedRoute>
  }
/>

        <Route
          path="/browse-jobs"
          element={<BrowseJobs />}
        />

        <Route
          path="/applied-jobs"
          element={<AppliedJobs />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/resume-assistant"
          element={<ResumeAssistant />}
        />

        {/* RECRUITER */}

        <Route
          path="/recruiter-login"
          element={<RecruiterLogin />}
        />

        <Route
          path="/recruiter-register"
          element={<RecruiterRegister />}
        />

        <Route
  path="/recruiter/dashboard"
  element={
    <ProtectedRoute>
      <RecruiterDashboard />
    </ProtectedRoute>
  }
/>

        <Route
          path="/post-job"
          element={<PostJob />}
        />

        <Route
          path="/manage-jobs"
          element={<ManageJobs />}
        />

        <Route
          path="/applicants"
          element={<Applicants />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;