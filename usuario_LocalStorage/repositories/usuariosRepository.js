import { conectarDB } from '../database/database';

// CONSULTAR TODOS LOS USUARIOS
export const obtenerUsuarios = async () => {
    try {
        const db = await conectarDB();

        const usuarios = await db.getAllAsync(
            'SELECT * FROM usuarios ORDER BY id DESC'
        );

        return usuarios;

    } catch (error) {
        console.error('Error al consultar usuarios:', error);
        throw error;
    }
};

// CONSULTAR UN USUARIO POR ID
export const obtenerUsuarioPorId = async (id) => {
    try {
        const db = await conectarDB();

        const usuario = await db.getFirstAsync(
            'SELECT * FROM usuarios WHERE id = ?',
            Number(id)
        );

        return usuario;

    } catch (error) {
        console.error('Error al consultar el usuario:', error);
        throw error;
    }
};

// AGREGAR UN USUARIO
export const agregarUsuario = async (nombre, edad) => {
    try {
        const db = await conectarDB();

        const resultado = await db.runAsync(
            'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
            nombre,
            Number(edad)
        );

        return resultado.lastInsertRowId;

    } catch (error) {
        console.error('Error al agregar usuario:', error);
        throw error;
    }
};

// ACTUALIZAR UN USUARIO
export const actualizarUsuario = async (id, nombre, edad) => {
    try {
        const db = await conectarDB();

        const resultado = await db.runAsync(
            'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
            nombre,
            Number(edad),
            Number(id)
        );

        return resultado.changes > 0;

    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        throw error;
    }
};

// ELIMINAR UN USUARIO
export const eliminarUsuario = async (id) => {
    try {
        const db = await conectarDB();

        const resultado = await db.runAsync(
            'DELETE FROM usuarios WHERE id = ?',
            Number(id)
        );

        return resultado.changes > 0;

    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        throw error;
    }
};