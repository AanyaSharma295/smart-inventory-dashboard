-- database.sql
CREATE DATABASE IF NOT EXISTS inventory_db;
USE inventory_db;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    threshold INT NOT NULL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO products (name, stock, threshold) VALUES
('Tide Detergent', 50, 20),
('Crest Toothpaste', 10, 15),
('Gillette Razors', 5, 10),
('Pantene Shampoo', 30, 25),
('Bounty Paper Towels', 8, 10),
('Charmin Toilet Paper', 12, 10),
('Dawn Dish Soap', 40, 15),
('Olay Body Wash', 15, 20),
('Febreze Air Freshener', 3, 10),
('Swiffer Dusters', 25, 15);
