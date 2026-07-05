document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.getElementById("formRegistro");
    const modalEdad = document.getElementById("modalEdad");
    const txtEdadPrompt = document.getElementById("txtEdadPrompt");
    const cerrarModalBtn = document.getElementById("cerrarModalBtn");

    const inputNombre = document.getElementById("nombre");
    const inputCorreo = document.getElementById("correo");
    const inputTelefono = document.getElementById("telefono");
    const inputFechaNac = document.getElementById("fechaNac");
    const inputPassword = document.getElementById("password");

    formRegistro.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombreLimpio = limpiarEspacios(inputNombre.value);

        if (!soloLetras(nombreLimpio)) {
            alert("El nombre solo debe contener letras");
            return;
        }
        if (!validarCorreo(inputCorreo.value)) {
            alert("El formato de correo electrónico es inválido");
            return;
        }
        if (!validarTelefono(inputTelefono.value)) {
            alert("El teléfono debe contener exactamente 10 dígitos numéricos");
            return;
        }
        if (!esMayorDeEdad(inputFechaNac.value)) {
            alert("Debes ser mayor de edad (18 años) para poder registrarte");
            return;
        }
        if (!validarPassword(inputPassword.value)) {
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