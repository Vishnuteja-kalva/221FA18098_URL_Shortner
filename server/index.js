
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const logger = require('./middleware/logger');
const security = require('./middleware/security');
const urlRoutes = require('./routes/urlRoutes');

const app = express();
app.use(express.json());
app.use(security);

const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://vishnuteja:13705teja@cluster.au0tm.mongodb.net/urlshortener";
mongoose.connect(MONGO_URL);
mongoose.connection.on('connected', () => logger.info('MongoDB connected'));
mongoose.connection.on('error', err => logger.error('MongoDB error: ' + err));

app.use('/api', urlRoutes);
app.use('/', urlRoutes); // for redirect

app.use((err, req, res, next) => {
	logger.error(err.stack);
	res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));

