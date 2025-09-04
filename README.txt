
TMDB Movie App – Midterm Project


Project Description:

This is a Node.js + MySQL web application built for the Midterm Project. It connects to a movie database modeled after the TMDB dataset and allows basic queries such as average revenue by genre.

Project Structure:

/tmdb-app
├── index.js                # Main Node.js application
├── package.json            # Dependencies
├── /sql
│   └── create_tables.sql   # SQL script to create and populate tables
└── /screenshots            # Screenshots of local app (for report)


How to Deploy in the University Lab Environment:

1. Log in to the course lab portal.
2. Create a new Node.js project folder.
3. Upload the following files:
   - index.js
   - package.json
   - create_tables.sql (for MySQL)
4. In the lab terminal:
   - Run `npm install express mysql2`
   - Import the SQL using MySQL terminal or web UI
5. Edit `index.js` to match lab MySQL credentials.
6. Run the server using: `node index.js`
7. Test via the provided lab URL.

