CREATE DATABASE constructora;
USE constructora;

CREATE TABLE herramientas
(
    idherramienta   INT AUTO_INCREMENT PRIMARY KEY,
    marca           VARCHAR(50)  NOT NULL,
    nombre          VARCHAR(50)  NOT NULL,
    descripcion     VARCHAR(100) NOT NULL,
    fotografia      VARCHAR(250) NULL,
    condicion       ENUM('bueno', 'regular','malo') NOT NULL DEFAULT 'bueno',
    tipo            ENUM('manual', 'electrica') NOT NULL DEFAULT 'electrica'
)ENGINE = INNODB;

-- x2 manuales
INSERT INTO herramientas (nombre, marca, descripcion, tipo)VALUES
('alicates', 'Kamasa', 'Para trabajos electricos', 'Manual'),
('Destornillador', 'Stanley', 'Tipo cruz imantado', 'Manual');

INSERT INTO 
    herramientas (nombre, marca, descripcion) VALUES
    ('Amoladora', 'Bosh', '500 Watts'),
    ('Taladro', 'DeWalt', 'Inalambrico 18V');

SELECT * FROM herramientas;