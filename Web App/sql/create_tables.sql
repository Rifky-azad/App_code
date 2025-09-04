CREATE DATABASE IF NOT EXISTS tmdb;
USE tmdb;


DROP TABLE IF EXISTS Movie_Keyword;
DROP TABLE IF EXISTS Keyword;
DROP TABLE IF EXISTS Movie_Crew;
DROP TABLE IF EXISTS Movie_Cast;
DROP TABLE IF EXISTS Person;
DROP TABLE IF EXISTS Movie_SpokenLanguage;
DROP TABLE IF EXISTS Spoken_Language;
DROP TABLE IF EXISTS Movie_ProductionCompany;
DROP TABLE IF EXISTS Production_Company;
DROP TABLE IF EXISTS Movie_Genre;
DROP TABLE IF EXISTS Genre;
DROP TABLE IF EXISTS Movie;
DROP TABLE IF EXISTS Crew;



CREATE TABLE Movie (
  movie_id INT PRIMARY KEY,
  title VARCHAR(255),
  release_date DATE,
  budget BIGINT,
  revenue BIGINT,
  runtime FLOAT,
  vote_average FLOAT,
  vote_count INT,
  popularity FLOAT
);

CREATE TABLE Genre (
  genre_id INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE Movie_Genre (
  movie_id INT,
  genre_id INT,
  PRIMARY KEY (movie_id, genre_id),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id),
  FOREIGN KEY (genre_id) REFERENCES Genre(genre_id)
);

CREATE TABLE Production_Company (
  company_id INT PRIMARY KEY,
  name VARCHAR(255)
);

CREATE TABLE Movie_ProductionCompany (
  movie_id INT,
  company_id INT,
  PRIMARY KEY (movie_id, company_id),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id),
  FOREIGN KEY (company_id) REFERENCES Production_Company(company_id)
);

CREATE TABLE Spoken_Language (
  language_code VARCHAR(10) PRIMARY KEY,
  language_name VARCHAR(100)
);

CREATE TABLE Movie_SpokenLanguage (
  movie_id INT,
  language_code VARCHAR(10),
  PRIMARY KEY (movie_id, language_code),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id),
  FOREIGN KEY (language_code) REFERENCES Spoken_Language(language_code)
);

CREATE TABLE Person (
  person_id INT PRIMARY KEY,
  name VARCHAR(255)
);

CREATE TABLE Movie_Cast (
  movie_id INT,
  person_id INT,
  role VARCHAR(255),
  PRIMARY KEY (movie_id, person_id),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id),
  FOREIGN KEY (person_id) REFERENCES Person(person_id)
);

CREATE TABLE Crew (
  credit_id INT PRIMARY KEY,
  name VARCHAR(255),
  job VARCHAR(255)
);

CREATE TABLE Movie_Crew (
  movie_id INT,
  credit_id INT,
  job VARCHAR(100),
  PRIMARY KEY (movie_id, credit_id, job),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id)
);

CREATE TABLE Keyword (
  keyword_id INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE Movie_Keyword (
  movie_id INT,
  keyword_id INT,
  PRIMARY KEY (movie_id, keyword_id),
  FOREIGN KEY (movie_id) REFERENCES Movie(movie_id),
  FOREIGN KEY (keyword_id) REFERENCES Keyword(keyword_id)
);


