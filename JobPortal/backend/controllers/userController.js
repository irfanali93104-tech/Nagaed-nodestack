const fs = require('fs');
const path = require('path');
const User = require("../models/User");

// @desc  Update user profile(name, avatar, company details)
exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar, companyName, companyDescription, companyLogo, resume } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = name || user.name;
    user.avatar = avatar || user.avatar;
    user.resume = resume || user.resume;

    // If employer, allow updating company info
    if (user.role === "employer") {
      user.companyName = companyName || user.companyName;
      user.companyDescription = companyDescription || user.companyDescription;
      user.companyLogo = companyLogo || user.companyLogo;
    }

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      avatar: user.avatar,
      role: user.role,
      companyName: user.companyName,
      companyDescription: user.companyDescription,
      companyLogo: user.companyLogo,
      resume: user.resume || '',
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Delete resume file (Jobseeker Only)
exports.deleteResume = async (req, res) => {
  try {
    const { resumeUrl } = req.body;

    // Extract File Name from the Url
    const fileName = resumeUrl?.split('/')?.pop();

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role !== "jobseeker")
      return res.status(403).json({ message: "Only jobseeker can delete resume" });

    // Construct the full file path
    const filepath = path.join(__dirname, '../uploads', fileName);

    // Check if the file exits and then delete
    if (fs.existsSync(filepath)) {
      // Delete the file
      fs.unlinkSync(filepath);
    }

    // Set the user's resume to an empty string
    user.resume = '';
    await user.save();

    res.json({ message: "Resume delete Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get User public profile
exports.getPublicProfile = async (req, res) => {
  try {
    const user = await user.findById(req.params.id).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: err.message });

  }
}