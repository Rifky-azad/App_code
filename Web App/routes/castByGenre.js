const express = require('express');
const router = express.Router();
const db = require('../db'); // Import shared database connection

// GET request for the /genres/cast route
router.get('/', (req, res) => {
  // SQL query: join movie, genre, and cast tables to count unique actors per genre
  const sql = `
    SELECT g.name AS genre, COUNT(DISTINCT mc.person_id) AS unique_actors
    FROM Movie m
    JOIN Movie_Genre mg ON m.movie_id = mg.movie_id
    JOIN Genre g ON g.genre_id = mg.genre_id
    JOIN Movie_Cast mc ON mc.movie_id = m.movie_id
    GROUP BY g.name
    ORDER BY unique_actors DESC;
  `;

  // Execute the query using the MySQL connection
  db.query(sql, (err, results) => {
    if (err) throw err;

    // Render the results in the EJS view 'castByGenre'
    res.render('castByGenre', {
      title: 'Unique Actors by Genre',
      data: results
    });
  });
});

module.exports = router;