const express = require('express');
const router = express.Router();
const db = require('../db'); // Import the shared database connection

// Route to display top 10 directors by average movie rating
router.get('/', (req, res) => {
  // SQL query: joins movie and movie_crew tables with the person (crew) table
  // Filters only those with job title 'Director'
  // Groups by director name, ensures each has at least 2 movies
  // Orders by highest average vote_average and limits results to top 10
  const sql = `
    SELECT p.name AS director, AVG(m.vote_average) AS average_rating
    FROM Movie m
    JOIN Movie_Crew mc ON m.movie_id = mc.movie_id
    JOIN Person p ON mc.person_id = p.person_id
    WHERE mc.job = 'Director'
    GROUP BY p.name
    HAVING COUNT(*) >= 2
    ORDER BY average_rating DESC
    LIMIT 10;
  `;

  // Execute the query and render the results in the 'directorsTop' EJS view
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('directorsTop', {
      data: results,
      title: 'Top 10 Directors by Average Rating'
    });
  });
});

module.exports = router;
