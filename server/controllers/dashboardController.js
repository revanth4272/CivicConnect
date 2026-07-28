const supabase = require("../config/supabase");

const getDashboard = async (req, res) => {
  try {

    const userId = req.user.id;

    // Active Complaints
    const { count: activeComplaints } =
      await supabase
        .from("complaints")
        .select("*", {
          count: "exact",
          head: true
        })
        .eq("created_by", userId)
        .neq("status", "Resolved");

    // Resolved Complaints
    const { count: resolvedComplaints } =
      await supabase
        .from("complaints")
        .select("*", {
          count: "exact",
          head: true
        })
        .eq("created_by", userId)
        .eq("status", "Resolved");

    // Votes
    const { count: totalVotes } =
      await supabase
        .from("votes")
        .select("*", {
          count: "exact",
          head: true
        })
        .eq("user_id", userId);

    // Donations
    const { data: donations } =
      await supabase
        .from("donations")
        .select(`
amount,
created_at,
donation_campaigns(title)
`)
        .eq("user_id", userId);

    const totalDonations =
      donations?.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      ) || 0;

    // Recent Complaints
    const { data: recentComplaints } =
      await supabase
        .from("complaints")
        .select("id,title,status,created_at")
        .eq("created_by", userId)
        .order("created_at", {
          ascending: false
        })
        .limit(5);

    // Recent Donations
    const { data: recentDonations } =
      await supabase
        .from("donations")
        .select("amount,created_at")
        .eq("user_id", userId)
        .order("created_at", {
          ascending: false
        })
        .limit(5);

    res.json({
      activeComplaints,
      resolvedComplaints,
      totalVotes,
      totalDonations,
      recentComplaints,
      recentDonations
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }
};

module.exports = {
  getDashboard
};