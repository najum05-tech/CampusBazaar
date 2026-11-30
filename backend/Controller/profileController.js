import mongoose from 'mongoose';
import Signup from '../Models/Signup.js';

// Public profile never exposes email, phone or location.
const PUBLIC_PROFILE_FIELDS = 'fullName badge university campus bio role';

export const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const isSelf = String(req.user._id) === id;

    const target = await Signup.findById(id).select('role').lean();
    if (!target) return res.status(404).json({ message: 'User not found' });

    // Admin profiles are private. Admins CAN view Buyer/Seller profiles.
    if (!isSelf && target.role === 'Admin') {
      return res.status(403).json({ message: 'Not allowed' });
    }

    const profile = await Signup.findById(id)
      .select(isSelf ? '-password' : PUBLIC_PROFILE_FIELDS)
      .lean();

    // Keeps existing shape (response.data.fullName still works for EditProfile).
    return res.status(200).json({ ...profile, isSelf });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    if (String(req.user._id) !== req.params.id) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    const { password, role, status, badge, _id, ...allowedUpdates } = req.body;
    if (Object.prototype.hasOwnProperty.call(req.body, 'email')) {
      allowedUpdates.email = req.body.email.trim().toLowerCase();
    }

    const user = await Signup.findByIdAndUpdate(req.params.id, allowedUpdates, {
      new: true,
      runValidators: true
    }).select('-password');

    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
