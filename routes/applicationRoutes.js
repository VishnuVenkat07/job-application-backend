// routes/applicationRoutes.js

const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware.js');
const { submitApplication } = require('../controllers/applicationController.js');

router.post('/apply', upload, submitApplication);

module.exports = router;