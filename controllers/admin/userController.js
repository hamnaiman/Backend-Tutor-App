import User from "../../models/User.js";
import StudentProfile from "../../models/StudentProfile.js";
import TutorProfile from "../../models/TutorModel.js";
import sendEmail from "../../utils/sendEmail.js";

/* ================= GET ALL USERS ================= */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= GET PENDING USERS ================= */
export const getPendingUsers = async (req, res) => {
  try {
    const pendingUsers = await User.find({ isApproved: false }).select("-password");
    res.json({ success: true, pendingUsers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= GET USER FULL DETAILS ================= */
export const getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    let profile = null;

    if (user.role === "student") {
      profile = await StudentProfile.findOne({ user: user._id });
    }

    if (user.role === "tutor") {
      profile = await TutorProfile.findOne({ user: user._id });
    }

    res.json({
      success: true,
      user,
      profile,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= APPROVE USER ================= */
export const approveUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isApproved = true;
    user.isBlocked = false;
    await user.save();

    await sendEmail({
      email: user.email,
      subject: "Registration Approved",
      message: `<p>Your account has been approved by admin. You can now log in.</p>`,
    });

    res.json({ success: true, message: "User approved successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= REJECT USER ================= */
export const rejectUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isApproved = false;
    user.isBlocked = true;
    await user.save();

    await sendEmail({
      email: user.email,
      subject: "Registration Rejected",
      message: `<p>Your registration was rejected by admin.</p>`,
    });

    res.json({ success: true, message: "User rejected successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= BLOCK USER ================= */
export const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isBlocked = true;
    await user.save();

    res.json({ success: true, message: "User blocked" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= UNBLOCK USER ================= */
export const unblockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isBlocked = false;
    await user.save();

    res.json({ success: true, message: "User unblocked" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= DELETE USER ================= */
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Also delete associated profile if exists
    if (user.role === "student") {
      await StudentProfile.deleteOne({ user: user._id });
    } else if (user.role === "tutor") {
      await TutorProfile.deleteOne({ user: user._id });
    }

    await user.deleteOne();

    res.json({ success: true, message: "User deleted permanently" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};