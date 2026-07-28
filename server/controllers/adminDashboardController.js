const supabase = require("../config/supabase");

const getDashboardStats = async (req, res) => {
  try {

    // ===========================
    // USERS
    // ===========================

    const { count: usersCount } = await supabase
      .from("users")
      .select("*", {
        count: "exact",
        head: true
      });

    // ===========================
    // COMPLAINTS
    // ===========================

    const { count: complaintsCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      });

    // ===========================
    // APPROVED
    // ===========================

    const { count: approvedCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("status", "approved");

    // ===========================
    // PENDING
    // ===========================

    const { count: pendingCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("status", "pending_verification");

    // ===========================
    // REJECTED
    // ===========================

    const { count: rejectedCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("status", "rejected");

    // ===========================
    // IN PROGRESS
    // ===========================

    const { count: inProgressCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("status", "in_progress");

    // ===========================
    // RESOLVED
    // ===========================

    const { count: resolvedCount } = await supabase
      .from("complaints")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("status", "resolved");

    // ===========================
    // VOTES
    // ===========================

    const { count: votesCount } = await supabase
      .from("votes")
      .select("*", {
        count: "exact",
        head: true
      });

    // ===========================
    // CAMPAIGNS
    // ===========================

    const { count: campaignsCount } = await supabase
      .from("donation_campaigns")
      .select("*", {
        count: "exact",
        head: true
      });

    // ===========================
    // ACTIVE CAMPAIGNS
    // ===========================

    const { count: activeCampaigns } = await supabase
      .from("donation_campaigns")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("funding_status", "active");

    // ===========================
    // COMPLETED CAMPAIGNS
    // ===========================

    const { count: completedCampaigns } = await supabase
      .from("donation_campaigns")
      .select("*", {
        count: "exact",
        head: true
      })
      .eq("funding_status", "completed");

    // ===========================
    // DONATIONS
    // ===========================

    const { data: donations } = await supabase
      .from("donations")
      .select("amount");

    const totalDonations =
      donations?.reduce(
        (sum, donation) =>
          sum + Number(donation.amount),
        0
      ) || 0;

    // ===========================
    // RECENT CAMPAIGNS
    // ===========================

    const { data: recentCampaigns } = await supabase
      .from("donation_campaigns")
      .select("id,title,raised_amount,target_amount,funding_status")
      .order("created_at", {
        ascending: false
      })
      .limit(5);

    res.json({
      total_users: usersCount || 0,

      total_complaints: complaintsCount || 0,

      approved_complaints: approvedCount || 0,

      pending_complaints: pendingCount || 0,

      rejected_complaints: rejectedCount || 0,

      in_progress_complaints: inProgressCount || 0,

      resolved_complaints: resolvedCount || 0,

      total_votes: votesCount || 0,

      total_campaigns: campaignsCount || 0,

      active_campaigns: activeCampaigns || 0,

      completed_campaigns:
        completedCampaigns || 0,

      total_donations: totalDonations,

      recent_campaigns:
        recentCampaigns || []
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Failed to load dashboard statistics."
    });

  }
};

module.exports = {
  getDashboardStats
};