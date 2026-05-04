const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET JOIN
router.get('/', (req, res) => {
  const query = `
    SELECT 
      o.id_order,
      u.nama,
      pk.judul_kelas,
      o.tanggal_order
    FROM orders o
    JOIN users u ON o.id_user = u.id_user
    JOIN produk_kelas pk ON o.id_kelas = pk.id_kelas
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST
router.post('/', (req, res) => {
  const { id_user, id_kelas } = req.body;

  db.query(
    'INSERT INTO orders (id_user, id_kelas, tanggal_order) VALUES (?, ?, CURDATE())',
    [id_user, id_kelas],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Order dibuat' });
    }
  );
});

module.exports = router;