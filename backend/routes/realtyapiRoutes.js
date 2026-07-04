const express = require('express');
const realtyapiController = require('../controllers/realtyapiController');

const router = express.Router();

router.get('/search', realtyapiController.searchProperties);
router.get('/autocomplete', realtyapiController.autocomplete);
router.get('/overview', realtyapiController.overview);
router.get('/properties/:propertyId', realtyapiController.getPropertyDetails);

module.exports = router;
