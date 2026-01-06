const express = require('express')
const router = express.Router()
const level5 = require('./level5')

router.get('/', (req, res) => {
    res.send(`<h2>You are at Level 4</h2>
        <a href="/level1/level2/level3/level4/level5" style="font-size: 20px;">Level 5</a>`);
})

router.use("/level5", level5)

module.exports = router