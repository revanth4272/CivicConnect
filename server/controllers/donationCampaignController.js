const supabase = require("../config/supabase");

// ===============================
// CREATE CAMPAIGN
// ===============================

const createCampaign = async (req, res) => {
  try {
    const {
      title,
      description,
      image_url,
      target_amount,
      upi_id,
      beneficiary_name,
      contact_number,
    } = req.body;

    if (
      !title ||
      !description ||
      !target_amount ||
      !upi_id ||
      !beneficiary_name ||
      !contact_number
    ) {
      return res.status(400).json({
        message: "Please fill all required fields.",
      });
    }

    const { data, error } = await supabase
      .from("donation_campaigns")
      .insert([
        {
          title,
          description,
          image_url,
          target_amount: Number(target_amount),
          raised_amount: 0,
          funding_status: "active",
          upi_id,
          beneficiary_name,
          contact_number,
          created_by: req.user.id,
        },
      ])
      .select()
      .single();

    if (error) {
      console.log("Create campaign error:", error);

      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(201).json(data);
  } catch (err) {
    console.log("CREATE CAMPAIGN ERROR:", err);

    return res.status(500).json({
      message: "Failed to create campaign.",
    });
  }
};

// ===============================
// GET ALL CAMPAIGNS
// ===============================

const getCampaigns = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("donation_campaigns")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.log("Get campaigns error:", error);

      return res.status(400).json({
        message: error.message,
      });
    }

    return res.json(data);
  } catch (err) {
    console.log("GET CAMPAIGNS ERROR:", err);

    return res.status(500).json({
      message: "Unable to fetch campaigns.",
    });
  }
};

// ===============================
// GET SINGLE CAMPAIGN
// ===============================

const getCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("donation_campaigns")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return res.status(404).json({
        message: "Campaign not found.",
      });
    }

    return res.json(data);
  } catch (err) {
    console.log("GET SINGLE CAMPAIGN ERROR:", err);

    return res.status(500).json({
      message: "Unable to fetch campaign.",
    });
  }
};

// ===============================
// UPDATE CAMPAIGN
// ===============================

const updateCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      ...req.body,
    };

    // Do not allow these fields to be changed
    delete updateData.id;
    delete updateData.created_at;
    delete updateData.created_by;

    const { data, error } = await supabase
      .from("donation_campaigns")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.log("Update campaign error:", error);

      return res.status(400).json({
        message: error.message,
      });
    }

    return res.json({
      message: "Campaign updated successfully.",
      campaign: data,
    });
  } catch (err) {
    console.log("UPDATE CAMPAIGN ERROR:", err);

    return res.status(500).json({
      message: "Unable to update campaign.",
    });
  }
};

// ===============================
// DELETE CAMPAIGN
// ===============================

// ===============================
// DELETE CAMPAIGN
// ===============================

const deleteCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    // Find campaign image
    const { data: campaign } = await supabase
      .from("donation_campaigns")
      .select("image_url")
      .eq("id", id)
      .single();

    // Delete campaign image from storage
    if (campaign?.image_url) {
      const fileName = campaign.image_url.split("/").pop();

      await supabase.storage
        .from("donation-images")
        .remove([fileName]);
    }

    // Delete related donations first
    const { error: donationError } = await supabase
      .from("donations")
      .delete()
      .eq("campaign_id", id);

    if (donationError) {
      return res.status(400).json({
        message: donationError.message
      });
    }

    // Delete campaign
    const { error } = await supabase
      .from("donation_campaigns")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(400).json({
        message: error.message
      });
    }

    res.json({
      message: "Campaign deleted successfully."
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to delete campaign."
    });
  }
};

// ===============================
// EXPORT
// ===============================

module.exports = {
  createCampaign,
  getCampaigns,
  getCampaign,
  updateCampaign,
  deleteCampaign,
};