CREATE DATABASE traveloop;

USE traveloop;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE trips (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    title VARCHAR(255),
    description TEXT,
    start_date DATE,
    end_date DATE,
    budget DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE itinerary (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    city VARCHAR(100),
    activity VARCHAR(255),
    activity_date DATE,
    cost DECIMAL(10,2),

    FOREIGN KEY(trip_id) REFERENCES trips(id)
);

CREATE TABLE checklist (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    item VARCHAR(255),
    status BOOLEAN DEFAULT FALSE,

    FOREIGN KEY(trip_id) REFERENCES trips(id)
);

CREATE TABLE notes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(trip_id) REFERENCES trips(id)
);