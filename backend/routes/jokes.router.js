const express = require('express');
const router = express.Router();

// Router pour tous les chemins sous /teaching (voir apps.js)

const jokesController = require('../controllers/jokes.controller');

router.get('/', jokesController.home);
router.get('/list', jokesController.list);
router.get('/random', jokesController.random);
module.exports = router;
