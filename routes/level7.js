const express = require("express")
const router = express.Router()

router.get('/', (req, res) => {
    res.send(`<h2>🎉 You are at Level 7</h2>`);
})

module.exports = router