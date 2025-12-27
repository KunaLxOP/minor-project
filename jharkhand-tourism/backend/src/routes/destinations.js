const express = require('express');
const router = express.Router();
const {
    getDestinations,
    getDestination,
    createDestination,
} = require('../controllers/destinationController');

router.route('/').get(getDestinations).post(createDestination);
router.route('/:id').get(getDestination);

module.exports = router;
