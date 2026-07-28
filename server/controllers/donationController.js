const supabase = require("../config/supabase");

// =======================================
// DONATE TO CAMPAIGN
// =======================================

const donate = async (req, res) => {
  try {
    const { campaign_id, amount } = req.body;

    // Validation
    if (!campaign_id || !amount) {
      return res.status(400).json({
        message: "Campaign ID and amount are required."
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        message: "Donation amount must be greater than zero."
      });
    }

    // Get Campaign
    const {
      data: campaign,
      error: campaignError
    } = await supabase
      .from("donation_campaigns")
      .select("*")
      .eq("id", campaign_id)
      .single();

    if (campaignError || !campaign) {
      return res.status(404).json({
        message: "Campaign not found."
      });
    }

    if (campaign.funding_status === "completed") {
      return res.status(400).json({
        message: "Campaign already completed."
      });
    }

    // Store Donation
    const {
      data: donation,
      error: donationError
    } = await supabase
      .from("donations")
      .insert([
        {
          campaign_id,
          amount: Number(amount),
          user_id: req.user.id
        }
      ])
      .select()
      .single();

    if (donationError) {
      return res.status(400).json(donationError);
    }

    // Calculate Total Raised
    const newRaisedAmount =
      Number(campaign.raised_amount || 0) +
      Number(amount);

    let fundingStatus = "active";

    if (
      newRaisedAmount >=
      Number(campaign.target_amount)
    ) {
      fundingStatus = "completed";
    }

    // Update Campaign
    await supabase
      .from("donation_campaigns")
      .update({
        raised_amount: newRaisedAmount,
        funding_status: fundingStatus
      })
      .eq("id", campaign_id);

    res.json({
      success: true,
      message: "Donation Successful ❤️",
      donation
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Donation failed."
    });

  }
};

// =======================================
// USER DONATION HISTORY
// =======================================

const getDonationHistory = async (req, res) => {

  try {

    const {
      data,
      error
    } = await supabase
      .from("donations")
      .select(`
        id,
        amount,
        created_at,
        donation_campaigns(
          id,
          title,
          image_url,
          beneficiary_name,
          funding_status,
          target_amount,
          raised_amount
        )
      `)
      .eq("user_id", req.user.id)
      .order("created_at", {
        ascending: false
      });

    if (error) {
      return res.status(400).json(error);
    }

    const totalDonated =
      data.reduce(
        (sum, donation) =>
          sum + Number(donation.amount),
        0
      );

    res.json({
      totalDonated,
      donations: data
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Unable to fetch donation history."
    });

  }

};

// =======================================
// CAMPAIGN DONATION LIST (ADMIN)
// =======================================

const getCampaignDonations = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      data,
      error
    } = await supabase
      .from("donations")
      .select(`
        id,
        amount,
        created_at,
        users(
          name,
          email
        )
      `)
      .eq("campaign_id", id)
      .order("created_at", {
        ascending: false
      });

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Unable to fetch campaign donations."
    });

  }

};

// =======================================
// ADMIN TOTAL DONATION SUMMARY
// =======================================

const getDonationSummary = async (req, res) => {

  try {

    const {
      data,
      error
    } = await supabase
      .from("donations")
      .select("amount");

    if (error) {
      return res.status(400).json(error);
    }

    const total =
      data.reduce(
        (sum, d) =>
          sum + Number(d.amount),
        0
      );

    res.json({
      totalDonations: total,
      totalTransactions: data.length
    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Unable to fetch donation summary."
    });

  }

};

module.exports = {

  donate,

  getDonationHistory,

  getCampaignDonations,

  getDonationSummary

};