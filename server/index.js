require("dotenv").config();

const express = require("express");
const cors = require("cors");

const testRoutes = require("./routes/testRoutes");
const authRoutes =
require("./routes/authRoutes");
const complaintRoutes =
require("./routes/complaintRoutes");
const app = express();
const profileRoutes =
require("./routes/profileRoutes");
const voteRoutes =
require("./routes/voteRoutes");
const donationRoutes =
  require(
    "./routes/donationRoutes"
  );
const donationCampaignRoutes =
require(
"./routes/donationCampaignRoutes"
);
const adminDashboardRoutes =
require(
"./routes/adminDashboardRoutes"
);
const adminAnalyticsRoutes =
require("./routes/adminAnalyticsRoutes");
const notificationRoutes =
require("./routes/notificationRoutes");
const userRoutes = require("./routes/UserRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const issueUpdateRoutes =
require("./routes/issueUpdateRoutes");
const userVoteRoutes =
require("./routes/userVoteRoutes");





app.use(cors());
app.use(express.json());

app.use("/api", testRoutes);
app.use("/api/auth", authRoutes);
app.use(
  "/api/complaints",
  complaintRoutes
);
app.use("/api/votes", voteRoutes);
app.use("/api", profileRoutes);

app.use(
  "/api/donations",
  donationRoutes
);
app.use(
  "/api/donation-campaigns",
  donationCampaignRoutes
);
app.use(
  "/api/admin",
  adminDashboardRoutes
);
app.use(
"/api/admin/analytics",
adminAnalyticsRoutes
);
app.use("/api/notifications", notificationRoutes);
app.use("/api/users", userRoutes);
app.use(
  "/api/dashboard",
  dashboardRoutes
);
app.use(
  "/api/issues",
  issueUpdateRoutes
);
app.use(
  "/api",
  userVoteRoutes
);





app.get("/", (req, res) => {
  res.send("CivicConnect API Running");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});