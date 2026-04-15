const User = require('../models/User');

// Update Profile Photo
const updateProfilePhoto = async (req, res) => {
    try {
        const { profilePhoto } = req.body; // Base64 image string
        const userId = req.user.id;
        
        if (!profilePhoto) {
            return res.status(400).json({ success: false, message: 'No photo provided' });
        }
        
        const user = await User.findByIdAndUpdate(
            userId,
            { profilePhoto },
            { new: true }
        ).select('-password');
        
        res.json({ success: true, message: 'Profile photo updated', data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    updateProfilePhoto,
    getProfile
};