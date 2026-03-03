import Post from "../../models/TutorPost.js";
import User from "../../models/User.js";
import sendEmail from "../../utils/sendEmail.js";

export const getPendingPosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: "pending" })
      .populate("tutor", "name email");

    res.json({ success: true, posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const approvePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.status = "approved";
    await post.save();

    const tutor = await User.findById(post.tutor);
    if (tutor) {
      await sendEmail({
        email: tutor.email,
        subject: "Post Approved",
        message: `<p>Your tutoring post has been approved by admin.</p>`
      });
    }

    res.json({ success: true, message: "Post approved" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const rejectPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.status = "rejected";
    await post.save();

    const tutor = await User.findById(post.tutor);
    if (tutor) {
      await sendEmail({
        email: tutor.email,
        subject: "Post Rejected",
        message: `<p>Your tutoring post has been rejected by admin.</p>`
      });
    }

    res.json({ success: true, message: "Post rejected" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};