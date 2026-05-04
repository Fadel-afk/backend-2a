const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET JOIN SEMUA
router.get('/', (req, res) => {
  const query = `
    SELECT 
      u.nama,
      pk.judul_kelas,
      o.tanggal_order,
      p.metode,
      p.status
    FROM pembayaran p
    JOIN orders o ON p.id_order = o.id_order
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
  const { id_order, metode, status } = req.body;

  db.query(
    'INSERT INTO pembayaran (id_order, metode, status) VALUES (?, ?, ?)',
    [id_order, metode, status],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Pembayaran berhasil' });
    }
  );
});

module.exports = router;