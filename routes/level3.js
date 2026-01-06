const express = require('express')
const router = express.Router()
const level4 = require('./level4')

router.get('/', (req, res) => {
    res.send(`<h2>You are at Level 3</h2>
        <a href="/level1/level2/level3/level4" style="font-size: 20px;">Level 4</a>`);
})

router.use("/level4", level4)

module.exports = router