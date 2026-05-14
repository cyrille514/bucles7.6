// Seleccionar los elementos del DOM
const inputTexto = document.getElementById('textoUsuario');
const boton = document.getElementById('btnInvertir');
const contenedor = document.getElementById('contenedorResultado');
const resultado = document.getElementById('textoInvertido');

// Escuchar el evento de clic en el botón
boton.addEventListener('click', () => {
    const textoOriginal = inputTexto.value;
    let textoAlReves = "";

    // Bucle for para recorrer el string desde el último carácter hasta el primero
    for (let i = textoOriginal.length - 1; i >= 0; i--) {
        textoAlReves += textoOriginal[i];
    }

    // Mostrar el resultado en la interfaz
    resultado.textContent = textoAlReves;
    contenedor.classList.remove('hidden');
});

