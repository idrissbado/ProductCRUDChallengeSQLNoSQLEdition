const express = require('express');
const router = express.Router();
const mysql = require('mysql2/promise');

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// CREATE
router.post('/products', async (req, res) => {
  try {
    const { name, price, category, inStock = true } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO Product (name, price, category, inStock) VALUES (?, ?, ?, ?)',
      [name, price, category, inStock]
    );
    res.status(201).json({ id: result.insertId, name, price, category, inStock });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL
router.get('/products', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Product');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get('/products/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Product WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/products/:id', async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;
    const [result] = await pool.execute(
      'UPDATE Product SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?',
      [name, price, category, inStock, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: req.params.id, name, price, category, inStock });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete('/products/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM Product WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
