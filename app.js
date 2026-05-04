const db = require('./config/db');
const express = require('express');
const app = express();

app.use(express.json());

const kategoriRoutes = require('./routes/kategoriRoutes');
const tutorRoutes = require('./routes/tutorRoutes');
const kelasRoutes = require('./routes/kelasRoutes');
const orderRoutes = require('./routes/orderRoutes');
const pembayaranRoutes = require('./routes/pembayaranRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/kategori', kategoriRoutes);
app.use('/tutor', tutorRoutes);
app.use('/kelas', kelasRoutes);
app.use('/orders', orderRoutes);
app.use('/pembayaran', pembayaranRoutes);
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API Running...');
});

app.listen(3000, () => {
  console.log('Server jalan di port 3000');
});