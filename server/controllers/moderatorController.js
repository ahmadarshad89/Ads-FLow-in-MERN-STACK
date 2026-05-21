const Ad = require('../models/Ad');

// GET /api/moderator/review-queue
const getReviewQueue = async (req, res) => {
  try {
    const ads = await Ad.find({ status: { $in: ['submitted', 'under_review'] } })
      .populate('user_id', 'name email')
      .populate('category_id', 'name')
      .sort({ createdAt: 1 });
    res.json(ads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/moderator/ads/:id/review
const reviewAd = async (req, res) => {
  try {
    const { action, note } = req.body; // action: 'approve' | 'reject'
    const ad = await Ad.findById(req.params.id);
    if (!ad) return res.status(404).json({ message: 'Ad not found' });

    ad.status = action === 'approve' ? 'payment_pending' : 'rejected';
    if (note) ad.mod_note = note;
    await ad.save();

    res.json({ message: `Ad ${action}d`, ad });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getReviewQueue, reviewAd };