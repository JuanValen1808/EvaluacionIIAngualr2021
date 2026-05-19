const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json()); 


const restaurantesRoutes = require('./routes/restaurantesRoutes');
const platosRoutes = require('./routes/platosRoutes');


app.use('/api/restaurantes', restaurantesRoutes);
app.use('/api/platos', platosRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});