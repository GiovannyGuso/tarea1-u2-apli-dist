const express = require('express');
const app = express();
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rutas
app.use('/concesionario', require('./routes/consesionario'));
app.use('/motos', require('./routes/motos'));
app.use('/mantenimiento', require('./routes/mantenimiento'));


app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
