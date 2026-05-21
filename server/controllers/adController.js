const Ad       = require('../models/Ad');
const Package  = require('../models/Package');

// GET /api/ads — public active ads
const getPublicAds = async (req, res) => {
  try {
    const { category, search, sort = 'rank' } = req.query;
    const filter = { status: 'published', expire_at: { $gt: new Date() } };

    if (category) filter.category_id = category;
    if (search)   filter.title = { $regex: search, $options: 'i' };

    const ads = await Ad.find(filter)
      .populate('category_id', 'name')
      .populate('package_id', 'name weight is_featured')
      .populate('user_id', 'name')
      .sort({ rank_score: -1, createdAt: -1 });

    res.json(ads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ads/:slug
const getAdBySlug = async (req, res) => {
  try {
    const ad = await Ad.findOne({ slug: req.params.slug, status: 'published' })
      .populate('category_id')
      .populate('package_id')
      .populate('user_id', 'name createdAt');

    if (!ad) return res.status(404).json({ message: 'Ad not found' });
    res.json(ad);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/client/ads — create draft
const createAd = async (req, res) => {
  try {
    const { title, description, category_id, price, media_url } = req.body;
    const slug = title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();

    const ad = await Ad.create({
      user_id: req.user._id,
      title, description, category_id, price, media_url, slug,
      status: 'draft',
    });
    res.status(201).json(ad);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/client/ads/:id/submit
const submitAd = async (req, res) => {
  try {
    const ad = await Ad.findOne({ _id: req.params.id, user_id: req.user._id });
    if (!ad) return res.status(404).json({ message: 'Ad not found' });
    if (ad.status !== 'draft') return res.status(400).json({ message: 'Only drafts can be submitted' });

    ad.status = 'submitted';
    await ad.save();
    res.json(ad);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/client/dashboard
const getClientDashboard = async (req, res) => {
  try {
    const ads = await Ad.find({ user_id: req.user._id })
      .populate('category_id', 'name')
      .populate('package_id', 'name price')
      .sort({ createdAt: -1 });
    res.json(ads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getPublicAds, getAdBySlug, createAd, submitAd, getClientDashboard };