const express = require('express')
const router = express.Router()
const level6 = require('./level6')
router.get('/', (req, res) => {
    res.send(`<h2>You are at Level 5</h2>
        <a href="/level1/level2/level3/level4/level5/level6" style="font-size: 20px;">Level 6</a>`);
})

router.use("/level6", level6)

module.exports = router