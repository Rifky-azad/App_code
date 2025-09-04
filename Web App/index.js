const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;


// Database connection (shared across routes)
const db = require('./db');

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));

// Import route modules
app.use('/genres/revenue', require('./routes/genresRevenue'));
app.use('/companies/budget', require('./routes/companiesBudget'));
app.use('/languages/common', require('./routes/languagesCommon'));
app.use('/directors/top', require('./routes/directorsTop'));
app.use('/genres/cast', require('./routes/castByGenre'));

// Home route
app.get('/', (req, res) => {
  res.render('index');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

