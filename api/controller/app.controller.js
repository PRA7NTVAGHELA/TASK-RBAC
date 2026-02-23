const express = require('express');
const router = express.Router();


const gettimezoneService = require('../service/setting.service');



router.get('/gettimezone', gettimezone);

module.exports = router;


function gettimezone(req, res, next) {
    gettimezoneService.gettimezone()
        .then(data => res.json(data))
        .catch(next);
}
