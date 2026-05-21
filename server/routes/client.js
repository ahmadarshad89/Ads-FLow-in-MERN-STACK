const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const { createAd, submitAd, getClientDashboard } = require('../controllers/adController');
const Payment = require('../models/Payment');
const Ad = require('../models/Ad');  // ← ADD THIS IMPORT
const { adRules, validate } = require('../validators/adValidator');

router.use(protect, authorize('client'));

router.get('/dashboard',         getClientDashboard);
router.post('/ads',              adRules, validate, createAd);
router.patch('/ads/:id/submit',  submitAd);

// PATCH /api/client/ads/:id/package - SELECT PACKAGE
router.patch('/ads/:id/package', async (req, res) => {
  try {
    const { package_id } = req.body;
    
    // Find the ad and ensure it belongs to this user
    const ad = await Ad.findOne({ _id: req.params.id, user_id: req.user._id });
    
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    
    if (ad.status !== 'payment_pending') {
      return res.status(400).json({ 
        message: 'Package can only be selected when payment is pending',
        currentStatus: ad.status 
      });
    }
    
    ad.package_id = package_id;
    await ad.save();
    
    // Populate package details for response
    await ad.populate('package_id');
    
    res.json({ 
      success: true,
      message: 'Package selected successfully',
      ad: {
        id: ad._id,
        title: ad.title,
        package: ad.package_id,
        amount: ad.package_id.price
      }
    });
  } catch (err) {
    console.error('Package selection error:', err);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/client/payments - SUBMIT PAYMENT PROOF
router.post('/payments', async (req, res) => {
  try {
    const { ad_id, amount, method, transaction_ref, sender_name, screenshot_url } = req.body;
    
    // Check duplicate transaction
    const exists = await Payment.findOne({ transaction_ref });
    if (exists) {
      return res.status(400).json({ message: 'Duplicate transaction reference' });
    }
    
    // Verify ad exists and belongs to user
    const ad = await Ad.findOne({ _id: ad_id, user_id: req.user._id });
    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }
    
    if (ad.status !== 'payment_pending') {
      return res.status(400).json({ 
        message: `Cannot submit payment. Ad status is: ${ad.status}` 
      });
    }
    
    // Create payment record
    const payment = await Payment.create({
      ad_id,
      user_id: req.user._id,
      amount,
      method,
      transaction_ref,
      sender_name,
      screenshot_url: screenshot_url || '',
    });
    
    // Update ad status
    ad.status = 'payment_submitted';
    await ad.save();
    
    res.status(201).json({ 
      success: true,
      message: 'Payment proof submitted successfully',
      payment 
    });
  } catch (err) {
    console.error('Payment submission error:', err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;