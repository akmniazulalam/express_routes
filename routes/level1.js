const express = require("express");
const router = express.Router();
const level2 = require('./level2')

router.get("/", (req, res) => {
  res.send(`<h2>You are at Level 1</h2>
        <a href="${req.baseUrl}/level2" style="font-size: 20px;">Level 2</a>`);
});

router.use("/level2", level2)

module.exports = router;
