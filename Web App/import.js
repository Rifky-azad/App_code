const fs = require('fs');
const csv = require('csv-parser');
const db = require('./db');

function safeJSON(str) {
  try {
    if (!str || typeof str !== 'string') return [];
    return JSON.parse(str.replace(/'/g, '"'));
  } catch {
    return [];
  }
}

async function importMoviesMetadata() {
  return new Promise((resolve, reject) => {
    const promises = [];

    fs.createReadStream('movies_metadata.csv')
      .pipe(csv())
      .on('data', (row) => {
        promises.push((async () => {
          try {
            const movie_id = parseInt(row.id);
            if (isNaN(movie_id)) return;

            const title = row.title;
            const release_date = row.release_date || null;
            const budget = parseInt(row.budget) || 0;
            const revenue = parseInt(row.revenue) || 0;
            const runtime = parseFloat(row.runtime) || 0;
            const vote_average = parseFloat(row.vote_average) || 0;
            const vote_count = parseInt(row.vote_count) || 0;
            const popularity = parseFloat(row.popularity) || 0;

            await db.promise().execute(
              `INSERT IGNORE INTO movie
              (movie_id, title, release_date, budget, revenue, runtime, vote_average, vote_count, popularity)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [movie_id, title, release_date, budget, revenue, runtime, vote_average, vote_count, popularity]
            );

            for (const genre of safeJSON(row.genres)) {
              await db.promise().execute(
                `INSERT IGNORE INTO genre (genre_id, name) VALUES (?, ?)`,
                [genre.id, genre.name]
              );
              await db.promise().execute(
                `INSERT IGNORE INTO movie_genre (movie_id, genre_id) VALUES (?, ?)`,
                [movie_id, genre.id]
              );
            }

            for (const keyword of safeJSON(row.keywords)) {
              await db.promise().execute(
                `INSERT IGNORE INTO keyword (keyword_id, name) VALUES (?, ?)`,
                [keyword.id, keyword.name]
              );
              await db.promise().execute(
                `INSERT IGNORE INTO movie_keyword (movie_id, keyword_id) VALUES (?, ?)`,
                [movie_id, keyword.id]
              );
            }

            for (const company of safeJSON(row.production_companies)) {
              await db.promise().execute(
                `INSERT IGNORE INTO production_company (company_id, name) VALUES (?, ?)`,
                [company.id, company.name]
              );
              await db.promise().execute(
                `INSERT IGNORE INTO movie_productioncompany (movie_id, company_id) VALUES (?, ?)`,
                [movie_id, company.id]
              );
            }

            for (const lang of safeJSON(row.spoken_languages)) {
              await db.promise().execute(
                `INSERT IGNORE INTO spoken_language (language_code, language_name) VALUES (?, ?)`,
                [lang.iso_639_1, lang.name]
              );
              await db.promise().execute(
                `INSERT IGNORE INTO movie_spokenlanguage (movie_id, language_code) VALUES (?, ?)`,
                [movie_id, lang.iso_639_1]
              );
            }
          } catch (e) {
            console.log("Skipping movie:", e.message);
          }
        })());
      })
      .on('end', async () => {
        await Promise.all(promises);
        resolve();
      })
      .on('error', reject);
  });
}

async function importCredits() {
  return new Promise((resolve, reject) => {
    const promises = [];

    fs.createReadStream('credits.csv')
      .pipe(csv())
      .on('data', (row) => {
        promises.push((async () => {
          try {
            const movie_id = parseInt(row.movie_id);
            if (isNaN(movie_id)) return;

            for (const actor of safeJSON(row.cast)) {
              const person_id = actor.cast_id;
              const name = actor.name;
              const role = actor.character;
              if (person_id && name) {
                await db.promise().execute(
                  `INSERT IGNORE INTO person (person_id, name) VALUES (?, ?)`,
                  [person_id, name]
                );
                await db.promise().execute(
                  `INSERT IGNORE INTO movie_cast (movie_id, person_id, role) VALUES (?, ?, ?)`,
                  [movie_id, person_id, role]
                );
              }
            }

            for (const crew of safeJSON(row.crew)) {
              const person_id = crew.id;
              const name = crew.name;
              const job = crew.job;
              if (person_id && name && job) {
                await db.promise().execute(
                  `INSERT IGNORE INTO crew (credit_id, name,job) VALUES (?, ?, ?)`,
                  [person_id, name,job]
                );
                await db.promise().execute(
                  `INSERT IGNORE INTO movie_crew (movie_id, credit_id, job) VALUES (?, ?, ?)`,
                  [movie_id, person_id, job]
                );
              }
            }
          } catch (e) {
            console.log("Skipping credits row:", e.message);
          }
        })());
      })
      .on('end', async () => {
        await Promise.all(promises);
        resolve();
      })
      .on('error', reject);
  });
}

(async () => {
  try {
    console.log("⏳ Starting import from movies_metadata.csv...");
    await importMoviesMetadata();
    console.log("✅ Movie metadata import complete.");

    console.log("⏳ Starting import from credits.csv...");
    await importCredits();
    console.log("✅ Credits import complete.");

    console.log("🎉 All data imported successfully.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Import failed:", err);
    process.exit(1);
  }
})();
