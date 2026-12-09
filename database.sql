-- ============================================
-- Base de datos: tec_web_
-- Semana 8 — CRUD de productos
-- ============================================

DROP DATABASE IF EXISTS tec_web_;
CREATE DATABASE tec_web_
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE tec_web_;

-- ─────────────────────────────────────────
-- Tabla: categorias
-- ─────────────────────────────────────────
CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

-- ─────────────────────────────────────────
-- Tabla: productos
-- ─────────────────────────────────────────
CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- ─────────────────────────────────────────
-- Tabla: usuarios (la que ya existía)
-- ─────────────────────────────────────────
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
);

-- ─────────────────────────────────────────
-- Datos de prueba
-- ─────────────────────────────────────────
INSERT INTO categorias (nombre) VALUES
  ('Bebidas'),
  ('Snacks'),
  ('Postres');

INSERT INTO productos (nombre, precio, categoria_id) VALUES
  ('Café', 35.00, 1),
  ('Refresco', 25.00, 1),
  ('Papas', 20.00, 2),
  ('Galletas', 18.00, 2),
  ('Flan', 30.00, 3);