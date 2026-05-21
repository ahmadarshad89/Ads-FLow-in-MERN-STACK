const cron = require('node-cron');
const Ad   = require('../models/Ad');

const scheduleCronJobs = () => {
  // Every hour — publish scheduled ads
  cron.schedule('0 * * * *', async () => {
    const now = new Date();
    const result = await Ad.updateMany(
      { status: 'scheduled', publish_at: { $lte: now } },
      { $set: { status: 'published' } }
    );
    if (result.modifiedCount) console.log(`⏰ Published ${result.modifiedCount} scheduled ads`);
  });

  // Every day at midnight — expire outdated ads
  cron.schedule('0 0 * * *', async () => {
    const result = await Ad.updateMany(
      { status: 'published', expire_at: { $lte: new Date() } },
      { $set: { status: 'expired' } }
    );
    if (result.modifiedCount) console.log(`💀 Expired ${result.modifiedCount} ads`);
  });

  console.log('✅ Cron jobs scheduled');
};

module.exports = { scheduleCronJobs };