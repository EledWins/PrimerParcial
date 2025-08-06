require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const peliculasRoutes = require('./routes/peliculasRoutes');

app.use(cors());
app.use(express.json());

app.use('/api/peliculas', peliculasRoutes);

app.get('/', (req, res) => {
  res.send('API de películas funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
