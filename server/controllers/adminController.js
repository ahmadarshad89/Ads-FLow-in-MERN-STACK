const Ad      = require('../models/Ad');
const Payment = require('../models/Payment');
const User    = require('../models/User');

// GET /api/admin/payment-queue
const getPaymentQueue = async (req, res) => {
  try {
    const payments = await Payment.find({ status: 'pending' })
      .populate('ad_id', 'title status')
      .populate('user_id', 'name email');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/admin/payments/:id/verify
const verifyPayment = async (req, res) => {
  try {
    const { action } = req.body; // 'verify' | 'reject'
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    payment.status = action === 'verify' ? 'verified' : 'rejected';
    await payment.save();

    if (action === 'verify') {
      const ad = await Ad.findById(payment.ad_id).populate('package_id');
      ad.status    = 'published';
      ad.publish_at = new Date();
      ad.expire_at  = new Date(Date.now() + ad.package_id.duration_days * 86400000);

      // Calculate rank score
      const pkg = ad.package_id;
      ad.rank_score = (pkg.is_featured ? 50 : 0) + (pkg.weight * 10) + 20 + ad.admin_boost;
      await ad.save();
    }

    res.json({ message: `Payment ${action}d` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/analytics/summary
const getAnalytics = async (req, res) => {
  try {
    const [totalAds, activeAds, pendingReview, expiredAds, totalUsers, payments] =
      await Promise.all([
        Ad.countDocuments(),
        Ad.countDocuments({ status: 'published' }),
        Ad.countDocuments({ status: { $in: ['submitted','under_review'] } }),
        Ad.countDocuments({ status: 'expired' }),
        User.countDocuments(),
        Payment.find({ status: 'verified' }),
      ]);

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    res.json({ totalAds, activeAds, pendingReview, expiredAds, totalUsers, totalRevenue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getPaymentQueue, verifyPayment, getAnalytics, getUsers };