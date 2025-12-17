const db = require("../db");
const { nanoid } = require("nanoid");

// POST /api/shorten
exports.shortenUrl = (req, res) => {
  const { original_url } = req.body;

  if (!original_url) {
    return res.status(400).json({ error: "original_url is required" });
  }

  const short_code = nanoid(7);

  db.run(
    `INSERT INTO url_mapping (original_url, short_code) VALUES (?, ?)`,
    [original_url, short_code],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Failed to shorten URL" });
      }

      res.json({ short_code });
    }
  );
};

// GET /:short_code
exports.redirectUrl = (req, res) => {
  const { short_code } = req.params;

  db.get(
    `SELECT original_url FROM url_mapping WHERE short_code = ?`,
    [short_code],
    (err, row) => {
      if (!row) {
        return res.status(404).json({ error: "Short URL not found" });
      }

      db.run(
        `INSERT INTO clicks (short_code, ip_address, user_agent)
         VALUES (?, ?, ?)`,
        [short_code, req.ip, req.headers["user-agent"]]
      );

      res.redirect(302, row.original_url);
    }
  );
};

// GET /api/stats/:short_code
exports.getStats = (req, res) => {
  const { short_code } = req.params;

  db.get(
    `SELECT COUNT(*) AS total_clicks FROM clicks WHERE short_code = ?`,
    [short_code],
    (err, row) => {
      if (!row) {
        return res.status(404).json({ error: "Short URL not found" });
      }

      res.json({
        short_code,
        total_clicks: row.total_clicks
      });
    }
  );
};