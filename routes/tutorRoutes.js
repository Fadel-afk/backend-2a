const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET
router.get('/', (req, res) => {
  db.query('SELECT * FROM tutor', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// POST
router.post('/', (req, res) => {
  const { nama_tutor, spesialisasi } = req.body;

  db.query(
    'INSERT INTO tutor (nama_tutor, spesialisasi) VALUES (?, ?)',
    [nama_tutor, spesialisasi],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Tutor ditambahkan' });
    }
  );
});

module.exports = router;