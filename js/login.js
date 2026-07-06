document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    const inputCorreo = document.getElementById("correo");
    const inputPassword = document.getElementById("password");

    formLogin.addEventListener("submit", (event) => {
        event.preventDefault();

        const correoValido = validarCorreo(inputCorreo.value);
        const passwordValido = validarPassword(inputPassword.value);

        console.log(`${inputCorreo.value}:${correoValido}`);
        console.log(`${inputPassword.value}:${passwordValido}`);

        if (!correoValido) {
            alert("El formato del correo ingresado es incorrecto");
            return;
        }

        if (!passwordValido) {
            alert("Credenciales incompatibles con las políticas de seguridad del sistema.");
            return;
        }

        alert("¡FELICIDADES!, rellenaste todo correctamente ;)");        
        window.location.href = "index.html";
    });
});