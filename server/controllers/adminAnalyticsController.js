const supabase = require("../config/supabase");

const getAnalytics = async (req, res) => {
  try {

    const { data: complaints, error } =
      await supabase
        .from("complaints")
        .select("*");

    if (error) {
      return res.status(400).json(error);
    }

    // =========================
    // STATUS COUNTS
    // =========================

    const statusCounts = {
      pending_verification: 0,
      approved: 0,
      in_progress: 0,
      resolved: 0,
      rejected: 0
    };

    // =========================
    // CATEGORY COUNTS
    // =========================

    const categoryCounts = {};

    // =========================
    // WARD COUNTS
    // =========================

    const wardCounts = {};

    // =========================
    // MONTHLY COUNTS
    // =========================

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];

    const monthlyCounts = {};

    months.forEach(month => {
      monthlyCounts[month] = 0;
    });

    // =========================
    // LOOP
    // =========================

    complaints.forEach((complaint) => {

      // Status

      if (
        statusCounts[
          complaint.status
        ] !== undefined
      ) {
        statusCounts[
          complaint.status
        ]++;
      }

      // Category

      const category =
        complaint.category || "Others";

      categoryCounts[category] =
        (categoryCounts[category] || 0) + 1;

      // Ward

      const ward =
        complaint.ward || "Unknown";

      wardCounts[ward] =
        (wardCounts[ward] || 0) + 1;

      // Monthly

      if (complaint.created_at) {

        const month =
          months[
            new Date(
              complaint.created_at
            ).getMonth()
          ];

        monthlyCounts[month]++;
      }

    });

    // =========================
    // TOP VOTED
    // =========================

    const topComplaints =
      [...complaints]
        .sort(
          (a, b) =>
            (b.vote_count || 0) -
            (a.vote_count || 0)
        )
        .slice(0, 5);

    // =========================
    // RECENT
    // =========================

    const recentComplaints =
      [...complaints]
        .sort(
          (a, b) =>
            new Date(b.created_at) -
            new Date(a.created_at)
        )
        .slice(0, 5);

    // =========================
    // EXTRA SUMMARY
    // =========================

    const totalComplaints =
      complaints.length;

    const resolvedPercentage =
      totalComplaints === 0
        ? 0
        : (
            (statusCounts.resolved /
              totalComplaints) *
            100
          ).toFixed(1);

    const pendingPercentage =
      totalComplaints === 0
        ? 0
        : (
            (statusCounts.pending_verification /
              totalComplaints) *
            100
          ).toFixed(1);

    // =========================
    // RESPONSE
    // =========================

    res.json({

      totalComplaints,

      resolvedPercentage,

      pendingPercentage,

      statusCounts,

      categoryCounts,

      wardCounts,

      monthlyCounts,

      topComplaints,

      recentComplaints

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Unable to load analytics."
    });

  }

};

module.exports = {
  getAnalytics
};