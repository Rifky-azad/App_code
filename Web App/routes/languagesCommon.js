const express = require('express');
const router = express.Router();
const db = require('../db'); // Import the shared MySQL database connection

// Route to display the most common spoken languages in highly-rated movies (vote_average >= 7.5)
router.get('/', (req, res) => {
  // SQL query: joins movie, movie_spokenlanguage, and spoken_language tables
  // Filters for movies with a vote average of 7.5 or higher
  // Groups the results by language name and orders by count in descending order
  const sql = `
    SELECT sl.language_name, COUNT(*) AS count
    FROM Movie m
    JOIN Movie_SpokenLanguage msl ON m.movie_id = msl.movie_id
    JOIN Spoken_Language sl ON msl.language_code = sl.language_code
    WHERE m.vote_average >= 7.5
    GROUP BY sl.language_name
    ORDER BY count DESC;
  `;

  // Execute the query and render the results in the 'languagesCommon' EJS view
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('languagesCommon', {
      data: results,
      title: 'Most Common Languages in Movies with High Ratings'
    });
  });
});

module.exports = router;
