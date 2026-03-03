import User from "../../models/User.js";
import Post from "../../models/TutorPost.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTutors = await User.countDocuments({ role: "tutor" });
    const totalStudents = await User.countDocuments({ role: "student" });
    const pendingUsers = await User.countDocuments({ isApproved: false });
    const approvedPosts = await Post.countDocuments({ status: "approved" });
    const rejectedPosts = await Post.countDocuments({ status: "rejected" });
    const pendingPosts = await Post.countDocuments({ status: "pending" });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalTutors,
        totalStudents,
        pendingUsers,
        approvedPosts,
        rejectedPosts,
        pendingPosts,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};