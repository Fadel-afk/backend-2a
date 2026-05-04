const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET JOIN
router.get('/', (req, res) => {
  const query = `
    SELECT 
      pk.id_kelas,
      pk.judul_kelas,
      pk.harga_kelas,
      t.nama_tutor,
      k.nama_kategori
    FROM produk_kelas pk
    JOIN tutor t ON pk.id_tutor = t.id_tutor
    JOIN kategori_kelas k ON pk.id_kategori = k.id_kategori
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST
router.post('/', (req, res) => {
  const { judul_kelas, harga_kelas, id_tutor, id_kategori } = req.body;

  db.query(
    'INSERT INTO produk_kelas (judul_kelas, harga_kelas, id_tutor, id_kategori) VALUES (?, ?, ?, ?)',
    [judul_kelas, harga_kelas, id_tutor, id_kategori],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Kelas ditambahkan' });
    }
  );
});

module.exports = router;