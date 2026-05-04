const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET
router.get('/', (req, res) => {
  db.query('SELECT * FROM kategori_kelas', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST
router.post('/', (req, res) => {
  const { nama_kategori } = req.body;

  db.query(
    'INSERT INTO kategori_kelas (nama_kategori) VALUES (?)',
    [nama_kategori],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Kategori ditambahkan' });
    }
  );
});

module.exports = router;