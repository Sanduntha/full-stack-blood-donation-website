const express = require('express');
const router = express.Router();
const { createRequest, getRequests, findDonors } = require('../controllers/requestController');
const auth = require('../middleware/auth');

router.post('/', auth, createRequest);
router.get('/', getRequests);
router.get('/donors', findDonors);

module.exports = router;
