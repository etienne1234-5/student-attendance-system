

require('dotenv').config();

const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'student_db',
  waitForConnections: true,
  connectionLimit: 10
});

const studentRoutesModule = require('./routes/students');
studentRoutesModule.setPool(pool);

app.use(express.static(path.resolve(__dirname, '../frontend')));
app.use('/api/students', studentRoutesModule.router);
app.get('*', (req, res) => res.sendFile(path.resolve(__dirname, '../frontend/index.html')));


app.get('/', (req, res) => res.json({ message: 'Student Management API - Use /api/students' }));

app.listen(process.env.PORT || 5001, () => console.log(`Backend: http://localhost:${process.env.PORT || 5001}`));

