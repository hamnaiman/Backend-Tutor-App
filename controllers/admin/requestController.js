import Request from "../../models/TutorRequest.js";
import User from "../../models/User.js";
import sendEmail from "../../utils/sendEmail.js";

export const getPendingRequests = async (req, res) => {
  try {
    const requests = await Request.find({ status: "pending" })
      .populate("student", "name email");

    res.json({ success: true, requests });
  } catch (err) {
    console.error("Get Pending Requests Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const approveRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request)
      return res.status(404).json({ message: "Request not found" });

    request.status = "assigned";
    await request.save();

    const student = await User.findById(request.student);
    if (student) {
      await sendEmail({
        email: student.email,
        subject: "Request Approved",
        message: `<p>Your tuition request has been accepted by admin.</p>`
      });
    }

    res.json({ success: true, message: "Request accepted successfully" });
  } catch (err) {
    console.error("Approve Request Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request)
      return res.status(404).json({ message: "Request not found" });

    request.status = "closed";
    await request.save();

    const student = await User.findById(request.student);
    if (student) {
      await sendEmail({
        email: student.email,
        subject: "Request Rejected",
        message: `<p>Your tuition request has been closed by admin.</p>`
      });
    }

    res.json({ success: true, message: "Request closed successfully" });
  } catch (err) {
    console.error("Reject Request Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};