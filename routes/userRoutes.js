const express = require('express');
const router = express.Router();
const db = require('../config/db');


router.get('/', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(result);
  });
});


router.post('/', (req, res) => {
  const { nama, email, password, no_hp } = req.body;

  db.query(
    'INSERT INTO users (nama, email, password, no_hp) VALUES (?, ?, ?, ?)',
    [nama, email, password, no_hp],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err });
      }
      res.json({ message: 'OK' });
    }
  );
});

router.patch('/:id', (req, res) => {
  const { nama, email, no_hp } = req.body;
  const id = req.params.id;

  db.query(
    'UPDATE users SET nama=?, email=?, no_hp=? WHERE id_user=?',
    [nama, email, no_hp, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err });
      }
      res.json({ message: 'User berhasil diupdate' });
    }
  );
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    'DELETE FROM users WHERE id_user=?',
    [id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'User berhasil dihapus' });
    }
  );
});

module.exports = router;