import {
    obtenerUsuarios as consultarUsuarios,
    obtenerUsuarioPorId as consultarUsuarioPorId,
    agregarUsuario as insertarUsuario,
    actualizarUsuario as modificarUsuario,
    eliminarUsuario as borrarUsuario
} from '../repositories/usuariosRepository';

// VALIDAR NOMBRE
const validarNombre = (nombre) => {
    if (!nombre || !nombre.trim()) {
        throw new Error('El nombre es obligatorio');
    }

    return nombre.trim();
};

// VALIDAR EDAD
const validarEdad = (edad) => {
    const edadNumero = Number(edad);

    if (
        edad === '' ||
        edad === null ||
        edad === undefined ||
        !Number.isInteger(edadNumero) ||
        edadNumero <= 0
    ) {
        throw new Error('Ingresa una edad válida');
    }

    return edadNumero;
};

// CONSULTAR TODOS LOS USUARIOS
export const obtenerUsuarios = async () => {
    return await consultarUsuarios();
};

// CONSULTAR USUARIO POR ID
export const obtenerUsuarioPorId = async (id) => {
    if (!id || Number(id) <= 0) {
        throw new Error('Identificador inválido');
    }

    return await consultarUsuarioPorId(id);
};

// AGREGAR USUARIO
export const agregarUsuario = async (nombre, edad) => {
    const nombreValidado = validarNombre(nombre);
    const edadValidada = validarEdad(edad);

    return await insertarUsuario(nombreValidado, edadValidada);
};

// ACTUALIZAR USUARIO
export const actualizarUsuario = async (id, nombre, edad) => {
    if (!id || Number(id) <= 0) {
        throw new Error('Identificador inválido');
    }

    const nombreValidado = validarNombre(nombre);
    const edadValidada = validarEdad(edad);

    const actualizado = await modificarUsuario(
        id,
        nombreValidado,
        edadValidada
    );

    if (!actualizado) {
        throw new Error('No se encontró el usuario');
    }

    return true;
};

// ELIMINAR USUARIO
export const eliminarUsuario = async (id) => {
    if (!id || Number(id) <= 0) {
        throw new Error('Identificador inválido');
    }

    const eliminado = await borrarUsuario(id);

    if (!eliminado) {
        throw new Error('No se encontró el usuario');
    }

    return true;
};