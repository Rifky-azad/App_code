const express = require('express');
const router = express.Router();
const db = require('../db'); // Import the shared database connection

// Route to display average revenue for each movie genre
router.get('/', (req, res) => {
  // SQL query: joins movie, movie_genre, and genre tables
  // Calculates average revenue per genre and orders the results in descending order
  const sql = `
    SELECT g.name AS genre, AVG(m.revenue) AS average_revenue
    FROM Movie m
    JOIN Movie_Genre mg ON m.movie_id = mg.movie_id
    JOIN Genre g ON g.genre_id = mg.genre_id
    GROUP BY g.name
    ORDER BY average_revenue DESC;
  `;

  // Execute the query and render the results in the 'genresRevenue' EJS view
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('genresRevenue', {
      title: 'Average Revenue by Genre',
      data: results
    });
  });
});

module.exports = router;
