const express = require('express');
const moviesControllers = require('../controllers/moviesController');

const router = express.Router();

router.param('id', moviesControllers.checkId);

router
  .route('/')
  .get(moviesControllers.getAllMovies)
  .post(moviesControllers.validateBody, moviesControllers.createMovie);

router
  .route('/:id')
  .get(moviesControllers.getMovie)
  .patch(moviesControllers.updateMovie)
  .delete(moviesControllers.deleteMovie);
module.exports = router;
