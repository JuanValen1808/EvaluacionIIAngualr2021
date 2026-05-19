const mysql = require('mysql2');

// Crear el pool de conexiones con los datos de tu base de datos
const pool = mysql.createPool({
    host: 'localhost',      // Servidor de la base de datos
    user: 'root',           // Tu usuario de MySQL
    password: '123456', // Tu contraseña de MySQL (déjala vacía '' si no tienes)
    database: 'la_ruta_del_sabor', // Nombre de la base de datos que creamos
    waitForConnections: true,
    connectionLimit: 10,    // Número máximo de conexiones simultáneas
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error al conectar a la base de datos:', err.message);
    } else {
        console.log('✅ Conexión exitosa a la base de datos MySQL.');
        connection.release(); // Libera la conexión de vuelta al pool
    }
});

module.exports = pool;