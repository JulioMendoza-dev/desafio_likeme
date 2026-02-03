express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');
const pool = require('./databse/db');

app.express.json();
app.cors();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/', (req, res) => {
  res.send('Hello World!');
});