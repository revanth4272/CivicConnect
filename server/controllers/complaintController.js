const supabase = require("../config/supabase");

const createNotification = async (
  userId,
  title,
  message,
  type
) => {
  await supabase
    .from("notifications")
    .insert([
      {
        user_id: userId,
        title,
        message,
        type
      }
    ]);
};

const createComplaint = async (req, res) => {
  try {

    const {
      title,
      description,
      location,
      ward,
      category,
      image_url
    } = req.body;

    const { data, error } =
      await supabase
        .from("complaints")
        .insert([
          {
            title,
            description,
            location,
            ward,
            category,
            image_url,
            status: "pending_verification",
            created_by: req.user.id
          }
        ])
        .select();

    if (error) {
      return res.status(400).json(error);
    }

    await createNotification(
      req.user.id,
      "Complaint Submitted",
      "Your complaint has been submitted successfully.",
      "complaint"
    );

    res.status(201).json(data);

  } catch (err) {
    res.status(500).json(err);
  }
};

const getMyComplaints = async (req, res) => {

  try {

    const { data, error } =
      await supabase
        .from("complaints")
        .select("*")
        .eq("created_by", req.user.id)
        .order("created_at", {
          ascending: false
        });

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  } catch (err) {
    res.status(500).json(err);
  }

};

const getPendingComplaints = async (req, res) => {

  try {

    const { data, error } =
      await supabase
        .from("complaints")
        .select("*")
        .eq(
          "status",
          "pending_verification"
        )
        .order("created_at", {
          ascending: false
        });

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const getApprovedComplaints =
async (req, res) => {

  try {

    const {
      search,
      category
    } = req.query;

    let query =
      supabase
        .from("complaints")
        .select("*")
        .eq(
          "status",
          "approved"
        );

    if (search) {

      query =
        query.ilike(
          "title",
          `%${search}%`
        );

    }

    if (category) {

      query =
        query.eq(
          "category",
          category
        );

    }

    const {
      data,
      error
    } =
      await query.order(
        "created_at",
        {
          ascending: false
        }
      );

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const updateComplaintStatus =
async (req, res) => {

  try {

    const { id } = req.params;

    const {
      status,
      admin_notes
    } = req.body;

    const validStatuses = [
      "pending_verification",
      "approved",
      "in_progress",
      "resolved",
      "rejected"
    ];

    if (
      !validStatuses.includes(status)
    ) {
      return res.status(400).json({
        message: "Invalid Status"
      });
    }

    const {
      data,
      error
    } =
      await supabase
        .from("complaints")
        .update({
          status,
          admin_notes,
          updated_at:
            new Date().toISOString()
        })
        .eq("id", id)
        .select();

    if (error) {
      return res.status(400).json(error);
    }

    const complaint = data[0];

    await createNotification(
      complaint.created_by,
      "Complaint Updated",
      `Your complaint is now ${status.replace("_", " ")}.`,
      "complaint"
    );

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const approveComplaint = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      data,
      error
    } =
      await supabase
        .from("complaints")
        .update({
          status: "approved",
          updated_at:
            new Date().toISOString()
        })
        .eq("id", id)
        .select();

    if (error) {
      return res.status(400).json(error);
    }

    await createNotification(
      data[0].created_by,
      "Complaint Approved",
      "Your complaint has been approved.",
      "complaint"
    );

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const rejectComplaint = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      data,
      error
    } =
      await supabase
        .from("complaints")
        .update({
          status: "rejected",
          updated_at:
            new Date().toISOString()
        })
        .eq("id", id)
        .select();

    if (error) {
      return res.status(400).json(error);
    }

    await createNotification(
      data[0].created_by,
      "Complaint Rejected",
      "Your complaint has been rejected.",
      "complaint"
    );

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const getComplaintById =
async (req, res) => {

  try {

    const { id } = req.params;

    const {
      data,
      error
    } =
      await supabase
        .from("complaints")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {

      return res.status(404).json({
        message:
          "Complaint not found"
      });

    }

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

const getAllComplaints =
async (req, res) => {

  try {

    const {
      data,
      error
    } =
      await supabase
        .from("complaints")
        .select("*")
        .order(
          "created_at",
          {
            ascending: false
          }
        );

    if (error) {
      return res.status(400).json(error);
    }

    res.json(data);

  } catch (err) {

    res.status(500).json(err);

  }

};

module.exports = {
  createComplaint,
  getMyComplaints,
  getPendingComplaints,
  getApprovedComplaints,
  approveComplaint,
  rejectComplaint,
  updateComplaintStatus,
  getComplaintById,
  getAllComplaints
};