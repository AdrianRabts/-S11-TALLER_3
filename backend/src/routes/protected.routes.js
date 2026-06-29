const { Router } = require('express');
const { verificarToken } = require('../middleware/auth.middleware');
const { getDashboard } = require('../controllers/protected.controller');

const router = Router();

router.get('/dashboard', verificarToken, getDashboard);

module.exports = router;
