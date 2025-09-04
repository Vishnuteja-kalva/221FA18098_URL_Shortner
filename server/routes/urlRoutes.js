const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');
const validateUrl = require('../middleware/validateUrl');

router.post('/shorten', validateUrl, urlController.shortenUrl);
router.get('/urls', urlController.getUrls);
router.get('/stats/:shortCode', urlController.getStats);
router.get('/:shortCode', urlController.redirectUrl);

module.exports = router;
