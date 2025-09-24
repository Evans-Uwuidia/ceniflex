const fs = require('fs');

let movies = JSON.parse(fs.readFileSync('./data/movies.json'));

function checkId(req, res, next, value) {
  console.log(`Movie ID is ${parseInt(value)}`);
  //FIND MOVIE BASED ON ID PARAMETER
  let movie = movies.find((movie) => movie.id === parseInt(value));
  if (!movie) {
    return res.status(404).json({
      status: 'fail',
      message: `movie with the id ${parseInt(value)} is not found.`,
    });
  }
  next();
}

function validateBody(req, res, next) {
  if (!req.body.name || !req.body.releaseYear) {
    return res.status(400).json({
      status: 'fail',
      message: 'Not a valid movie data',
    });
  }
  next();
}

const getAllMovies = (req, res) => {
  res.status(200).json({
    status: 'success',
    requestedAt: req.requestedAt,
    count: movies.length,
    data: {
      movies,
    },
  });
};

const getMovie = (req, res) => {
  const { id } = req.params;
  const selectedMovieID = movies.findIndex(
    (movie) => movie.id === parseInt(id)
  );
  console.log(selectedMovieID);

  /*  if (selectedMovieID === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `movie with the id ${id} is not found.`,
    });
  } */
  const selectedMovie = movies[selectedMovieID];
  res.json({
    status: 'success',
    data: {
      selectedMovie,
    },
  });
};

const createMovie = (req, res) => {
  const newMovie = { id: movies[movies.length - 1].id + 1, ...req.body };
  console.log(newMovie);
  movies.push(newMovie);
  fs.writeFile('./data/movies.json', JSON.stringify(movies), (err) => {
    if (err) {
      console.error('Error writing file:', err);
    } else {
      res.status(201).json({
        status: 'success',
        data: {
          newMovie,
        },
      });
    }
  });
};

const updateMovie = (req, res) => {
  const id = parseInt(req.params.id);
  const clientData = req.body;
  const updatedMove = movies.find((movie) => movie.id === id);
  const indexOfUpdatedMove = movies.indexOf(updatedMove);
  console.log(indexOfUpdatedMove, typeof indexOfUpdatedMove);

  /* if (indexOfUpdatedMove === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `movie with the id ${id} is not found.`,
    });
  } */

  Object.assign(updatedMove, clientData);

  fs.writeFile('./data/movies.json', JSON.stringify(movies), (err) => {
    if (err) {
      console.error('Error writing file:', err);
    } else {
      res.status(200).json({
        status: 'success',
        data: {
          updatedMove,
        },
      });
    }
  });
};

const deleteMovie = (req, res) => {
  const id = parseInt(req.params.id);
  const deletedMovie = movies.find((movie) => movie.id === id);
  const deletedMovieId = movies.indexOf(deletedMovie);

  /* if (deletedMovieId === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `movie with the id ${id} is not found to be deleted.`,
    });
  }
 */
  movies.splice(deletedMovieId, 1);

  fs.writeFile('./data/movies.json', JSON.stringify(movies), (err) => {
    if (err) {
      console.error('Error writing file:', err);
    } else {
      res.status(204).json({
        status: 'success',
        data: {
          movie: null,
        },
      });
    }
  });
};

module.exports = {
  getAllMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
  checkId,
  validateBody,
};
