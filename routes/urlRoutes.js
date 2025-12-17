const express = require("express");
const router = express.Router();

const {
  shortenUrl,
  redirectUrl,
  getStats
} = require("../controllers/urlController");

// create short url
router.post("/api/shorten", shortenUrl);

// redirect to original url
router.get("/:short_code", redirectUrl);

// analytics
router.get("/api/stats/:short_code", getStats);

module.exports = router;