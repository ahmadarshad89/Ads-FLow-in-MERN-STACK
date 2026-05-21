const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { scheduleCronJobs } = require('./cron/jobs');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

app.use('/api/auth',       require('./routes/auth'));
app.use('/api/packages',   require('./routes/packages'));
app.use('/api/ads',        require('./routes/ads'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/client',     require('./routes/client'));
app.use('/api/moderator',  require('./routes/moderator'));
app.use('/api/admin',      require('./routes/admin'));
app.use('/api/questions',  require('./routes/questions'));
app.use('/api/health',     require('./routes/health'));

scheduleCronJobs();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 AdFlow Pro API running on port ${PORT}`));