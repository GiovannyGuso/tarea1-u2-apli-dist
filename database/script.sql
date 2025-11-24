-- Crear y usar la base de datos
CREATE DATABASE IF NOT EXISTS tarea1_motos;
USE tarea1_motos;

-- Tabla de concesionarios
CREATE TABLE concesionario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150),
    descripcion TEXT
);
CREATE TABLE mantenimiento (
    id INT AUTO_INCREMENT PRIMARY KEY,
    moto_id INT NOT NULL,
    fecha DATE NOT NULL,
    descripcion TEXT,
    costo DECIMAL(10,2),
    FOREIGN KEY (moto_id) REFERENCES moto(id)
);


-- Tabla de motos
CREATE TABLE moto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    placa VARCHAR(20) UNIQUE NOT NULL,
    cilindraje INT NOT NULL,
    tipo VARCHAR(50), -- ej: "sport", "scooter", "enduro"
    concesionario_id INT,
    FOREIGN KEY (concesionario_id) REFERENCES concesionario(id)
);

-- Datos de ejemplo (opcional)
INSERT INTO concesionario (nombre, direccion, descripcion) VALUES
('Motos Quito', 'Av. Siempre Viva 123', 'Concesionario especializado en motos deportivas'),
('Motos Santo Domingo', 'Calle Central 456', 'Motos de trabajo y ciudad');

INSERT INTO moto (marca, modelo, placa, cilindraje, tipo, concesionario_id) VALUES
('Yamaha', 'FZ', 'ABC-001', 150, 'naked', 1),
('Honda', 'XR150', 'XYZ-123', 150, 'enduro', 2);

INSERT INTO mantenimiento (moto_id, fecha, descripcion, costo) VALUES
(1, '2025-01-10', 'Cambio de aceite y ajuste general', 35.50),
(2, '2025-02-03', 'Revisión de frenos y cambio de pastillas', 48.90);

