import * as SQLite from 'expo-sqlite';

// Variable para almacenar la conexión
let db;

// Abrir e inicializar la base de datos
export const conectarDB = async () => {
    try {
        if (!db) {
            db = await SQLite.openDatabaseAsync('usuarios.db');

            // Crear la tabla de usuarios
            await db.execAsync(`
                CREATE TABLE IF NOT EXISTS usuarios (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    nombre TEXT NOT NULL,
                    edad INTEGER NOT NULL
                );
            `);

            console.log('Base de datos y tabla creadas correctamente');
        }

        return db;

    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
        throw error;
    }
};