<div align="center">

<img src="https://www.cdcuauhtemoc.tecnm.mx/wp-content/uploads/2021/08/LOGO-VERTICAL-TECNM.png" alt="Tecnológico Nacional de México" width="70" align="left">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Instituto_Tecnologico_de_Oaxaca_-_original.svg/1280px-Instituto_Tecnologico_de_Oaxaca_-_original.svg.png" alt="Instituto Tecnologico de Oaxaca" width="70" align="right">

# Instituto Tecnológico de Oaxaca

### utileria.js

#### Librería de validaciones en JavaScript

Cruz Bautista Mauricio Raciel  
Ingenieria en Sistemas Computacionales  
Programación Web, Verano 2026

</div>

---
## Contenido  

- [Descripción](#descripción)
- [Demo en vivo](#demo-en-vivo)
- [Instalación](#instalación)
- [Funciones de la librería](#funciones-de-la-librería)
- [Ejemplos de uso](#ejemplos-de-uso)
- [Integración en el proyecto](#integración-en-el-proyecto)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Video de demostración](#video-de-demostración)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Autor](#autor)

---

## Descripción

**utileria.js** es una librería de funciones en JavaScript, escrita sin frameworks y sin dependencias externas, que resuelve un problema muy común en cualquier formulario web: validar datos del usuario (correos, contraseñas, nombres, teléfonos, fechas de nacimiento) de forma consistente y reutilizable, sin acoplar esa lógica a una interfaz visual específica.

La librería integra tres vistas de ejemplo:

- Un **formulario de registro** que valida nombre, apellidos, correo, contraseña, teléfono, código postal y fecha de nacimiento, mostrando la edad calculada en una ventana modal.
- Un **formulario de login** que valida correo y contraseña.
- Un **panel principal** a modo de directorio para navegar entre ambos módulos.

---

## Demo

El proyecto está desplegado en GitHub Pages:

**https://raciel7u7.github.io/Actividad-2-Librer-a-utileria.js-/**

---

## Instalación

Para usar la librería en cualquier proyecto HTML, primero debes descargar `utileria.js`, después solo necesitas incluirla en tu proyecto usando una etiqueta `<script>`, **antes** de cualquier script que dependa de sus funciones:

```html
<script src="js/utileria.js" defer></script>
<script src="js/tu-script.js" defer></script>
```

No requiere instalación por gestor de paquetes (npm, yarn, etc.) ni build tools: es JavaScript compatible con cualquier navegador moderno.

---

## Funciones de la librería
| Función | Parámetros | Valor que Retorna | Descripción |
|---|---|---|---|
| `validarCorreo` | `correo: string` | `boolean` | Valida que el texto tenga formato de correo electrónico |
| `soloLetras` | `cadena: string` | `boolean` | Valida que el texto contenga solo letras (incluye acentos y ñ) |
| `validarLongitud` | `numero: number\|string`, `maxLongitud: number` | `boolean` | Valida que la longitud en caracteres no exceda un máximo |
| `calcularEdad` | `fechaNacimiento: string` | `number` | Calcula la edad a partir de una fecha |
| `esMayorDeEdad` | `fechaNacimiento: string` | `boolean` | Determina si la persona es mayor de 18 años |
| `validarPassword` | `password: string` | `boolean` | Valida mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial |
| `validarTelefono` | `telefono: string\|number` | `boolean` | Valida que el número tenga exactamente 10 dígitos |
| `limpiarEspacios` | `cadena: string` | `string` | Elimina espacios sobrantes al inicio, final, y entre palabras |

---

## Ejemplos de uso

### Validar un correo electrónico

```js
validarCorreo("estudiante@universidad.mx");
// true

validarCorreo("correo-invalido");
// false
```

### Validar que un texto contenga solo letras

```js
soloLetras("María José");
// true

soloLetras("Juan123");
// false
```

### Validar longitud de un valor

```js
validarLongitud("68050", 5);
// true

validarLongitud("680501", 5);
// false
```

### Calcular edad y validar mayoría de edad

```js
calcularEdad("2005-03-14");
// 21

esMayorDeEdad("2005-03-14");
// true
```

### Validar una contraseña segura

```js
validarPassword("Segura123!");
// true

validarPassword("insegura");
// false
```

### Validar un número de teléfono

```js
validarTelefono("9511234567");
// true

validarTelefono("951-123-45");
// false
```

### Limpiar espacios de un texto

```js
limpiarEspacios("   Juan   Pérez   ");
// "Juan Pérez"
```

---

## Integración en el proyecto

- **`registro.html`** utiliza `soloLetras`, `validarCorreo`, `validarLongitud`, `validarTelefono`, `esMayorDeEdad`, `calcularEdad` y `validarPassword` para validar cada campo del formulario antes de completar el registro. Si la persona es menor de edad, el flujo se detiene con una alerta; si el registro es exitoso, una ventana modal muestra la edad calculada por la librería.
- **`login.html`** utiliza `validarCorreo` y `validarPassword` para validar las credenciales de acceso.
- **`index.html`** funciona como panel de navegación entre ambos módulos.

---

## Estructura del repositorio

```
utileria/
├── README.md
├── index.html
├── login.html
├── registro.html
├── css/
│   └── styles.css
├── js/
│   ├── utileria.js
│   ├── login.js
│   └── registro.js
└── img/
    └── 
```

---

## Capturas de pantalla

### Panel principal

![Panel principal](img/panel_principal.png)

### Formulario de registro

![Formulario de registro](img/form_registro.png)

### Modal con la edad calculada

![Modal de edad](img/modal.png)

### Formulario de login

![Formulario de login](img/form_login.png)

### Consola mostrando resultados de las funciones

![Resulatos validos](img/prueba_validos.png)

![Resultados no validos](img/prueba_no_validos.png)

---

## Video de demostración


---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- GitHub Pages para el despliegue

---

## Autor
