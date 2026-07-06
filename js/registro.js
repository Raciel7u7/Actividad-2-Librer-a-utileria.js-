document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.getElementById("formRegistro");
    const modalEdad = document.getElementById("modalEdad");
    const txtEdadPrompt = document.getElementById("txtEdadPrompt");
    const cerrarModalBtn = document.getElementById("cerrarModalBtn");

    const inputNombre = document.getElementById("nombre");
    const inputApellidoPat = document.getElementById("apellidoPat");
    const inputApellidoMat= document.getElementById("apellidoMat");
    const inputCorreo = document.getElementById("correo");
    const inputCodigoPostal = document.getElementById("codigoPostal");
    const inputTelefono = document.getElementById("telefono");
    const inputFechaNac = document.getElementById("fechaNac");
    const inputPassword = document.getElementById("password");
    
    formRegistro.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombreLimpio = limpiarEspacios(inputNombre.value);
        const apellidoPatLimpio = limpiarEspacios(inputApellidoPat.value);
        const apellidoMatLimpio = limpiarEspacios(inputApellidoMat.value);

        const nombreValido = soloLetras(nombreLimpio);
        const apellidoPatValido = soloLetras(apellidoPatLimpio);
        const apellidoMatValido = soloLetras(apellidoMatLimpio);
        const correoValido = validarCorreo(inputCorreo.value);
        const codioPostalValido = validarLongitud(inputCodigoPostal.value, 5);
        const telefonoValido = validarTelefono(inputTelefono.value);
        const fechaNacimientoValido = esMayorDeEdad(inputFechaNac.value);
        const passwordValido = validarPassword(inputPassword.value);
        
        console.log(`${nombreLimpio}: ${nombreValido}`);        
        console.log(`${apellidoPatLimpio}: ${apellidoPatValido}`);        
        console.log(`${apellidoMatLimpio}: ${apellidoMatValido}`);        
        console.log(`${inputCorreo.value}: ${correoValido}`);        
        console.log(`${inputCodigoPostal.value}: ${codioPostalValido}`);
        console.log(`${inputTelefono.value}: ${telefonoValido}`);
        console.log(`${inputFechaNac.value}: ${fechaNacimientoValido}`);
        console.log(`${inputPassword.value}: ${passwordValido}`);

        if (!nombreValido) {
            alert("El nombre solo debe contener letras");
            return;
        }
        if (!apellidoPatValido) {
            alert("El apellido paterno solo debe contener letras");
            return;
        }
        if (!apellidoMatValido) {
            alert("El apellido materno solo debe contener letras");
            return;
        }
        
        if (!correoValido) {
            alert("El formato de correo electrónico es inválido");
            return;
        }
        if(!codioPostalValido) {
            alert("El código postal introducido excede los 5 digitos");
            return;
        }

        if (!telefonoValido) {
            alert("El teléfono debe contener exactamente 10 dígitos numéricos");
            return;
        }
        if (!fechaNacimientoValido) {
            alert("Debes ser mayor de edad (18 años) para poder registrarte");
            return;
        }
        if (!passwordValido) {
            alert("La contraseña debe contener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial");
            return;
        }

        const edadCalculada = calcularEdad(inputFechaNac.value);
        
        txtEdadPrompt.textContent = `Bienvenido ${nombreLimpio}. El sistema ha calculado tu edad en ${edadCalculada} años, puedes navegar :)`;
        modalEdad.style.display = "flex";
    });

    cerrarModalBtn.addEventListener("click", () => {
        modalEdad.style.display = "none";
        formRegistro.reset();
        window.location.href = "login.html";
    });
});