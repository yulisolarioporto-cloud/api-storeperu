CREATE DATABASE dbstoreperu;

USE dbstoreperu; 

CREATE TABLE marcas(
  id      INT AUTO_INCREMENT PRIMARY KEY,
  marca  VARCHAR(30) NOT NULL
)ENGINE = INNODB; 

CREATE TABLE productos(
  id      INT AUTO_INCREMENT PRIMARY KEY,
  idmarca INT,
  descripcion VARCHAR(50),
  precio DECIMAL(7,2),
  stock  INT,
  garantia TINYINT,
  CONSTRAINT fk_marca_producto 
  FOREIGN KEY (idmarca) REFERENCES marcas(id)
)ENGINE = INNODB;  
INSERT INTO marcas (marca) VALUES
('Cocacola');

INSERT INTO productos (idmarca, descripcion, precio, stock, garantia) VALUES
(1, 'Coca-Cola Original Taste Soda', 3.50, 50, 1),
(1, 'Fanta Orange Soda', 3.20, 40, 1),
(1, 'Sprite Lemon-Lime Soda', 3.20, 35, 1),
(1, 'Coca-Cola Lime', 3.60, 20, 1);

SELECT*FROM productos;