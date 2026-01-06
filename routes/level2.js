const express = require('express')
const router = express.Router()
const level3 = require('./level3')

router.get('/', (req, res) => {
    res.send(`<h2>You are at Level 2</h2>
        <a href="${req.baseUrl}/level3" style="font-size: 20px;">Level 3</a>`);
})

router.use('/level3', level3)


module.exports = router