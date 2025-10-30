const express = require('express');
const { handleGenerateNewShortURL, handleGetAnalytics, getAllUrls, getUrl } = require('../controllers/url')
const router = express.Router();

router.get('/getAll', getAllUrls)

router.post("/", handleGenerateNewShortURL)
router.get('/:shortId', getUrl);
router.get("/analytics/:shortId", handleGetAnalytics)

module.exports = router