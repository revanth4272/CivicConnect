import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { lazy, Suspense } from "react";

import ProtectedRoute from "./routes/ProtectedRoute";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ScrollToTop from "./components/ScrollToTop";

// Lazy Loaded Pages
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const CitizenDashboard = lazy(() => import("./pages/CitizenDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const Complaints = lazy(() => import("./pages/Complaints"));
const CreateComplaint = lazy(() => import("./pages/CreateComplaints"));
const CommunityIssues = lazy(() => import("./pages/CommunityIssues"));
const Donations = lazy(() => import("./pages/Donations"));
const Profile = lazy(() => import("./pages/Profile"));
const ComplaintDetails = lazy(() => import("./pages/ComplaintDetails"));
const PendingComplaints = lazy(() => import("./pages/PendingComplaints"));
const AdminComplaintManagement = lazy(() =>
  import("./pages/AdminComplaintManagement")
);
const AdminUsers = lazy(() => import("./pages/AdminUsers"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const CreateCampaign = lazy(() => import("./pages/CreateCampaign"));
const AdminCampaigns = lazy(() => import("./pages/AdminCampaigns"));
const CampaignDetails = lazy(() => import("./pages/CampaignDetails"));
const DonationHistory = lazy(() => import("./pages/DonationHistory"));
const EditCampaign = lazy(() => import("./pages/EditCampaign"));

function App() {
  const user = JSON.parse(
    localStorage.getItem("user") ||
      sessionStorage.getItem("user") ||
      "null"
  );

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<LoadingSkeleton />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                {user?.role === "admin" ? (
                  <AdminDashboard />
                ) : (
                  <CitizenDashboard />
                )}
              </ProtectedRoute>
            }
          />

          <Route
            path="/complaints"
            element={
              <ProtectedRoute>
                <Complaints />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-complaint"
            element={
              <ProtectedRoute>
                <CreateComplaint />
              </ProtectedRoute>
            }
          />

          <Route
            path="/community-issues"
            element={
              <ProtectedRoute>
                <CommunityIssues />
              </ProtectedRoute>
            }
          />

          <Route
            path="/donations"
            element={
              <ProtectedRoute>
                <Donations />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/community-issues/:id"
            element={<ComplaintDetails />}
          />

          <Route
            path="/pending-complaints"
            element={<PendingComplaints />}
          />

          <Route
            path="/admin/complaints"
            element={<AdminComplaintManagement />}
          />

          <Route
            path="/admin/users"
            element={<AdminUsers />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />

          <Route
            path="/admin/create-campaign"
            element={
              <ProtectedRoute>
                <CreateCampaign />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/campaigns"
            element={
              <ProtectedRoute>
                <AdminCampaigns />
              </ProtectedRoute>
            }
          />

          <Route
            path="/campaign/:id"
            element={
              <ProtectedRoute>
                <CampaignDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/donation-history"
            element={
              <ProtectedRoute>
                <DonationHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/edit-campaign/:id"
            element={
              <ProtectedRoute>
                <EditCampaign />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;