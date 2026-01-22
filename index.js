require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// Routers
app.use('/nosql', require('./NoSQLcontroller'));
app.use('/sql', require('./SQLcontroller'));

app.get('/', (req, res) => {
  res.send('Product CRUD Challenge SQL/NoSQL Edition by Idriss Bado');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
