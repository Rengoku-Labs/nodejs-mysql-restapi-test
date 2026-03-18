CREATE DATABASE IF NOT EXISTS companydb;

USE companydb;

CREATE TABLE employee(
    id INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    name VARCHAR(45) DEFAULT NULL,
    salary INT DEFAULT NULL
    
);

INSERT INTO employee VALUES
(1, 'Joe',1000 ),
(2, 'Henry',20000 ),
(3, 'Sam',2500 ),
(4, 'Max',1500 );


  