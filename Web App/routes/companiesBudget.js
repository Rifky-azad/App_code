const express = require('express');
const router = express.Router();
const db = require('../db'); // Import the shared database connection

// Route to display average movie budget per production company
router.get('/', (req, res) => {
  // SQL query: joins movie, movie_productioncompany, and production_company tables
  // to calculate the average budget for each company
  const sql = `
    SELECT pc.name AS production_company, AVG(m.budget) AS average_budget
    FROM Movie m
    JOIN Movie_ProductionCompany mp ON m.movie_id = mp.movie_id
    JOIN Production_Company pc ON pc.company_id = mp.company_id
    GROUP BY pc.name
    ORDER BY average_budget DESC;
  `;

  // Execute the query and render the results in the 'companiesBudget' EJS view
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('companiesBudget', { 
      data: results, 
      title: 'Average Budget by Production Company' 
    });
  });
});

module.exports = router;
