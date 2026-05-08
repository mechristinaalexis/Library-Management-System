const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');



const app = express();

app.use(bodyParser.json());
app.use(cors());


const db = mysql.createConnection({
  host: 'localhost', 
  user: 'root',      
  password: 'mysql123',     
  database: 'library_system'
});


app.get('/books', (req, res) => {
  db.query('SELECT * FROM bookstock', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});


app.post('/books', (req, res) => {
  const { id, title, author, genre, rackNo, dateOfPurchase, isAvailable } = req.body;
  const query = `INSERT INTO bookstock (id, title, author, genre, rackNo, dateOfPurchase, isAvailable) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(query, [id, title, author, genre, rackNo, dateOfPurchase, isAvailable], (err) => {
    if (err) throw err;
    res.send('Book added successfully');
  });
});

app.delete('/books/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM bookstock WHERE id = ?', [id], (err) => {
    if (err) throw err;
    res.send(`Book with ID ${id} deleted successfully`);
  });
});

const PORT = 5001;
app.listen(PORT, ()=>{
  console.log('server loded');
})
