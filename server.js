const express = require('express');
const db = require('./database');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'DecodeLabs Project 3 - Database Integration API' });
});

// CREATE
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  const sql = `INSERT INTO users (name, email, age) VALUES (?, ?, ?)`;
  db.run(sql, [name, email, age], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id: this.lastID, name, email, age });
  });
});

// READ
app.get('/users', (req, res) => {
  db.all(`SELECT * FROM users`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// READ ONE
app.get('/users/:id', (req, res) => {
  db.get(`SELECT * FROM users WHERE id = ?`, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'User not found' });
    res.json(row);
  });
});

// UPDATE
app.put('/users/:id', (req, res) => {
  const { name, email, age } = req.body;
  const sql = `UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?`;
  db.run(sql, [name, email, age, req.params.id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: 'User updated', changes: this.changes });
  });
});

// DELETE
app.delete('/users/:id', (req, res) => {
  db.run(`DELETE FROM users WHERE id = ?`, [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User deleted', changes: this.changes });
  });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
