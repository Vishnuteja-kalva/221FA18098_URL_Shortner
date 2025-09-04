const Url = require('../models/Url');
const Analytics = require('../models/Analytics');
const generateShortCode = require('../utils/shortCode');

const EXPIRY_MINUTES = 30;

exports.shortenUrl = async (req, res) => {
  const { originalUrl, shortCode: userCode } = req.body;
  let shortCode = userCode;
  if (shortCode) {
    // Validate custom code: only alphanumeric, 3-20 chars
    if (!/^[a-zA-Z0-9_-]{3,20}$/.test(shortCode)) {
      return res.status(400).json({ error: 'Short code must be 3-20 characters, alphanumeric or -/_' });
    }
    const exists = await Url.findOne({ shortCode });
    if (exists) {
      return res.status(400).json({ error: 'Short code already in use. Please choose another.' });
    }
  } else {
    let exists = true;
    while (exists) {
      shortCode = generateShortCode();
      exists = await Url.findOne({ shortCode });
    }
  }
  const expiresAt = new Date(Date.now() + EXPIRY_MINUTES * 60000);
  const url = new Url({ originalUrl, shortCode, expiresAt });
  await url.save();
  res.json({ shortCode, originalUrl, expiresAt });
};

exports.redirectUrl = async (req, res) => {
  const { shortCode } = req.params;
  const url = await Url.findOne({ shortCode });
  if (!url) return res.status(404).send('URL not found');
  if (url.expiresAt < new Date()) return res.status(410).send('URL expired');
  url.clicks++;
  await url.save();
  await Analytics.create({ shortCode, ip: req.ip, userAgent: req.get('User-Agent') });
  res.redirect(url.originalUrl);
};

exports.getUrls = async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 });
  res.json(urls);
};

exports.getStats = async (req, res) => {
  const { shortCode } = req.params;
  const url = await Url.findOne({ shortCode });
  if (!url) return res.status(404).send('URL not found');
  const analytics = await Analytics.find({ shortCode });
  res.json({ url, analytics });
};
