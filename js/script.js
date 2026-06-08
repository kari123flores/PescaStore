function validarRegistro() {

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;
    let confirmar = document.getElementById("confirmar").value;

    if (nombre.trim() === "") {
        alert("Debe ingresar un nombre");
        return false;
    }

    if (correo.trim() === "") {
        alert("Debe ingresar un correo");
        return false;
    }

    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres");
        return false;
    }

    if (!/[A-Z]/.test(password)) {
        alert("La contraseña debe contener una mayúscula");
        return false;
    }

    if (!/[0-9]/.test(password)) {
        alert("La contraseña debe contener un número");
        return false;
    }

    if (!/[!@#$%^&*]/.test(password)) {
        alert("La contraseña debe contener un carácter especial");
        return false;
    }

    if (password !== confirmar) {
        alert("Las contraseñas no coinciden");
        return false;
    }

    alert("Usuario registrado correctamente");
    return true;
}

function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let productoExistente = carrito.find(producto => producto.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
}

function mostrarCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let tabla = document.getElementById("tablaCarrito");
    let totalCarrito = document.getElementById("totalCarrito");

    if (!tabla || !totalCarrito) {
        return;
    }

    tabla.innerHTML = "";

    let total = 0;

    if (carrito.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">El carrito está vacío</td>
            </tr>
        `;

        totalCarrito.innerText = "$0";
        return;
    }

    carrito.forEach(producto => {
        let subtotal = producto.precio * producto.cantidad;
        total += subtotal;

        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio.toLocaleString("es-CL")}</td>
                <td>${producto.cantidad}</td>
                <td>$${subtotal.toLocaleString("es-CL")}</td>
            </tr>
        `;
    });

    totalCarrito.innerText = "$" + total.toLocaleString("es-CL");
}

function vaciarCarrito() {
    localStorage.removeItem("carrito");
    mostrarCarrito();
    alert("Carrito vaciado");
}