/**
 * Valida si una cadena de texto cumple con el formato de correo electrónico
 * @param {string} correo - Cadena de texto a evaluar
 * @returns {boolean} True si el formato es válido
 */
function validarCorreo(correo) {
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexCorreo.test(correo);
}

/**
 * Valida que una cadena de texto contenga únicamente letras (acepta caracteres en español)
 * @param {string} cadena - Texto a evaluar
 * @returns {boolean} True si contiene solo letras
 */
function soloLetras(cadena) {
    const regexLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    return regexLetras.test(cadena);
}


/**
 * Valida si la longitud de un número no excede un límite establecido
 * @param {number|string} numero - Valor numérico a comprobar
 * @param {number} maxLongitud - Longitud máxima permitida
 * @returns {boolean} True si es menor o igual al límite
 */
function validarLongitud(numero, maxLongitud) {
    return String(numero).trim().length <= maxLongitud;
}

/**
 * Calcula la edad exacta basándose en una fecha de nacimiento
 * @param {string} fechaNacimiento - Fecha usando el formato AAAA-MM-DD
 * @returns {number} Edad calculada en años
 */
function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad;
}

/**
 * Determina si una persona es mayor de edad (mínimo 18 años)
 * @param {string} fechaNacimiento - Fecha en formato AAAA-MM-DD
 * @returns {boolean} True si es mayor o igual a 18 años
 */
function esMayorDeEdad(fechaNacimiento) {
    const edad = calcularEdad(fechaNacimiento);
    return edad >= 18;
}

/**
 * Valida políticas de seguridad de contraseñas( mín 8 caracteres, 1 mayúscula, 1 minúscula, 1 número y 1 carácter especial)
 * @param {string} password - Contraseña a evaluar
 * @returns {boolean} True si cumple las políticas
 */
function validarPassword(password) {
    const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regexPassword.test(password);
}


/**
 * Valida si una cadena corresponde a un número de telefono de México (10 dígitos)
 * @param {string|number} telefono - Número de telefono a evaluar
 * @returns {boolean} True si cumple con los 10 dígitos numéricos
 */
function validarTelefono(telefono) {
    const regexTelefono = /^\d{10}$/;
    return regexTelefono.test(String(telefono).trim());
}

/**
 * Limpia textos eliminando espacios y duplicados (Limpieza de inputs de nombre)
 * @param {string} cadena - Texto ruidoso por el usuario
 * @returns {string} Cadena limpia
 */
function limpiarEspacios(cadena) {
    if (!cadena) return "";
    return cadena.trim().replace(/\s+/g, " ");
}