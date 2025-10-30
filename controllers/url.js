const shortId = require('shortid');
const URL = require('../models/url')

const handleGenerateNewShortURL = async (req, res) => {
    const body = req.body
     const { redirectURL } = req.body;
    if(!redirectURL) {
        return res.status(400).json({ message: 'url is required' })
    }
    const shortid = shortId.generate()
    await URL.create({
        shortId: shortid,
        redirectURL: redirectURL,
        visitHistory: [],
        createdBy: req.user._id
    });

    return res.status(201).json({ message: 'URL created successfully', shortId: shortid })
}

const getAllUrls = async (req, res) => {
    const user = req.user;
    const allurls = await URL.find({ createdBy: user._id })
    return res.json({ urls: allurls })
}

const getUrl = async (req, res) => {
    const shortid = req.params.shortId

    const entry = await URL.findOneAndUpdate(
    { 
        shortId: shortid
     },
     {
        $push: {
            visitHistory: { 
                timestamp: Date.now() 
            }
        }
     }
    );
    if (!entry || !entry.redirectURL) return res.status(404).json({ message: 'URL not found' });
    res.redirect(entry.redirectURL)
}

const handleGetAnalytics = async (req, res) => {
    const shortid = req.params.shortId

    const result = await URL.findOne({ 
        shortId: shortid 
    })
    res.json({ totalClicks: result.visitHistory.length, analytics: result.visitHistory })
}

module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
    getAllUrls,
    getUrl
}