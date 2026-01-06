const express = require('express')
const router = express.Router()
const level7 = require('./level7')

router.get('/', (req, res) => {
    res.send(`<h2>You are at Level 6</h2>
        <a href="/level1/level2/level3/level4/level5/level6/level7" style="font-size: 20px;">Level 7</a>`);
})

router.use("/level7", level7)

module.exports = router