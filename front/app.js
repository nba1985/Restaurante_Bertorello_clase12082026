const API = "http://localhost:3000/api";

const formPedido = document.getElementById("formPedido");
const selectPlato = document.getElementById("plato");
const contenedorPedidos = document.getElementById("contenedorPedidos");
const mensaje = document.getElementById("mensaje");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

const modalCuenta = document.getElementById("modalCuenta");

const modalConfirmacion =
    document.getElementById("modalConfirmacion");

const cerrarConfirmacion =
    document.getElementById("cerrarConfirmacion");

const tituloConfirmacion =
    document.getElementById("tituloConfirmacion");

const textoConfirmacion =
    document.getElementById("textoConfirmacion");

const btnConfirmar =
    document.getElementById("btnConfirmar");

const btnCancelarConfirmacion =
    document.getElementById("btnCancelarConfirmacion");

let pedidoACancelar = null;

const modalTitulo = document.getElementById("modalTitulo");
const modalTotal = document.getElementById("modalTotal");
const cerrarModal = document.getElementById("cerrarModal");
const btnAceptarCuenta = document.getElementById("btnAceptarCuenta");

let pedidos = [];
let filtroActual = "Todos";


// =============================
// CARGAR PLATOS
// =============================

const cargarPlatos = async () => {
    try {
        const respuesta = await fetch(`${API}/platos`);
        const platos = await respuesta.json();

        selectPlato.innerHTML =
            '<option value="">Seleccione un plato</option>';

        platos.forEach(plato => {
            const option = document.createElement("option");

            option.value = plato.idPlato;

            option.textContent =
                `${plato.nombre} - $${Number(plato.precio).toLocaleString("es-AR")}`;

            selectPlato.appendChild(option);
        });

    } catch (error) {
        mostrarMensaje("Error al cargar los platos", true);
    }
};


// =============================
// CARGAR PEDIDOS
// =============================

const cargarPedidos = async () => {
    try {
        const respuesta = await fetch(`${API}/pedidos`);

        pedidos = await respuesta.json();

        mostrarPedidos();

    } catch (error) {
        mostrarMensaje("Error al cargar los pedidos", true);
    }
};


// =============================
// MOSTRAR PEDIDOS
// =============================

const mostrarPedidos = () => {

    contenedorPedidos.innerHTML = "";

    let pedidosFiltrados = pedidos;


    if (filtroActual === "En curso") {

        pedidosFiltrados = pedidos.filter(
            pedido => pedido.estado !== "Entregado"
        );
    }


    if (pedidosFiltrados.length === 0) {

        contenedorPedidos.innerHTML =
            "<p>No hay pedidos para mostrar.</p>";

        return;
    }


    pedidosFiltrados.forEach(pedido => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("tarjeta-pedido");


        let claseEstado = "";

        if (pedido.estado === "Pendiente") {
            claseEstado = "estado-pendiente";
        }

        if (pedido.estado === "En preparación") {
            claseEstado = "estado-preparacion";
        }

        if (pedido.estado === "Entregado") {
            claseEstado = "estado-entregado";
        }


        let botones = "";


        // Guardar y Avanzar:
        // disponibles mientras el pedido no esté entregado.
        if (pedido.estado !== "Entregado") {

            botones += `
                <button
                    class="btn-guardar"
                    onclick="guardarPedido(${pedido.idPedido})"
                >
                    Guardar
                </button>

                <button
                    class="btn-avanzar"
                    onclick="avanzarPedido(${pedido.idPedido})"
                >
                    Avanzar
                </button>
            `;
        }


        // Volver:
        // solamente desde En preparación hacia Pendiente.
        if (pedido.estado === "En preparación") {

            botones += `
                <button
                    class="btn-volver"
                    onclick="volverPedido(${pedido.idPedido})"
                >
                    ◀ Volver
                </button>
            `;
        }


        // Cancelar:
        // solamente para pedidos pendientes.
        if (pedido.estado === "Pendiente") {

            botones += `
                <button
                    class="btn-cancelar"
                    onclick="cancelarPedido(${pedido.idPedido})"
                >
                    Cancelar
                </button>
            `;
        }


        // Cuenta:
        // disponible para cualquier pedido.
        botones += `
            <button
                class="btn-cuenta"
                onclick="verCuenta(${pedido.mesa})"
            >
                Cuenta
            </button>
        `;


        tarjeta.innerHTML = `
            <h3>Mesa ${pedido.mesa}</h3>

            <p>
                <strong>Plato:</strong>
                ${pedido.plato}
            </p>

            <p>
                <strong>Precio unitario:</strong>
                $${Number(pedido.precioUnitario).toLocaleString("es-AR")}
            </p>

            <p>
                <strong>Importe:</strong>
                $${Number(pedido.importe).toLocaleString("es-AR")}
            </p>

            <span class="estado ${claseEstado}">
                ${pedido.estado}
            </span>

            ${
                pedido.estado !== "Entregado"
                    ? `
                        <div class="edicion">

                            <label>
                                Cantidad
                            </label>

                            <input
                                type="number"
                                id="cantidad-${pedido.idPedido}"
                                min="1"
                                value="${pedido.cantidad}"
                            >

                        </div>
                    `
                    : `
                        <p>
                            <strong>Cantidad:</strong>
                            ${pedido.cantidad}
                        </p>
                    `
            }

            <div class="acciones">
                ${botones}
            </div>
        `;


        contenedorPedidos.appendChild(tarjeta);
    });
};


// =============================
// CREAR PEDIDO
// =============================

formPedido.addEventListener("submit", async (event) => {

    event.preventDefault();


    const mesa = Number(
        document.getElementById("mesa").value
    );

    const idPlato = Number(
        selectPlato.value
    );

    const cantidad = Number(
        document.getElementById("cantidad").value
    );


    try {

        const respuesta = await fetch(`${API}/pedidos`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                mesa,
                idPlato,
                cantidad
            })
        });


        const datos = await respuesta.json();


        if (!respuesta.ok) {

            mostrarMensaje(
                datos.mensaje,
                true
            );

            return;
        }


        mostrarMensaje(
            datos.mensaje
        );


        formPedido.reset();

        document.getElementById("cantidad").value = 1;


        await cargarPedidos();

    } catch (error) {

        mostrarMensaje(
            "Error al crear el pedido",
            true
        );
    }
});


// =============================
// GUARDAR CAMBIOS
// =============================

const guardarPedido = async (idPedido) => {

    const pedido = pedidos.find(
        p => p.idPedido === idPedido
    );


    const cantidad = Number(
        document.getElementById(
            `cantidad-${idPedido}`
        ).value
    );


    await actualizarPedido(
        idPedido,
        cantidad,
        pedido.estado
    );
};


// =============================
// AVANZAR ESTADO
// =============================

const avanzarPedido = async (idPedido) => {

    const pedido = pedidos.find(
        p => p.idPedido === idPedido
    );


    const cantidad = Number(
        document.getElementById(
            `cantidad-${idPedido}`
        ).value
    );


    let nuevoEstado;


    if (pedido.estado === "Pendiente") {

        nuevoEstado = "En preparación";

    } else if (pedido.estado === "En preparación") {

        nuevoEstado = "Entregado";

    } else {

        return;
    }


    await actualizarPedido(
        idPedido,
        cantidad,
        nuevoEstado
    );
};


// =============================
// VOLVER ESTADO
// =============================

const volverPedido = async (idPedido) => {

    const pedido = pedidos.find(
        p => p.idPedido === idPedido
    );


    if (pedido.estado !== "En preparación") {
        return;
    }


    const cantidad = Number(
        document.getElementById(
            `cantidad-${idPedido}`
        ).value
    );


    await actualizarPedido(
        idPedido,
        cantidad,
        "Pendiente"
    );
};


// =============================
// ACTUALIZAR PEDIDO
// =============================

const actualizarPedido = async (
    idPedido,
    cantidad,
    estado
) => {

    try {

        const respuesta = await fetch(
            `${API}/pedidos/${idPedido}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    cantidad,
                    estado
                })
            }
        );


        const datos = await respuesta.json();


        if (!respuesta.ok) {

            mostrarMensaje(
                datos.mensaje,
                true
            );

            return;
        }


        mostrarMensaje(
            datos.mensaje
        );


        await cargarPedidos();

    } catch (error) {

        mostrarMensaje(
            "Error al actualizar el pedido",
            true
        );
    }
};


// =============================
// CANCELAR PEDIDO
// =============================

const cancelarPedido = (idPedido) => {

    pedidoACancelar = idPedido;

    tituloConfirmacion.textContent =
        "Cancelar pedido";

    textoConfirmacion.textContent =
        "¿Está seguro de que desea cancelar este pedido?";

    btnConfirmar.textContent =
        "Sí, cancelar pedido";

    modalConfirmacion.classList.add("activo");
};


// =============================
// CONFIRMAR CANCELACIÓN
// =============================

btnConfirmar.addEventListener("click", async () => {

    if (pedidoACancelar === null) {
        return;
    }

    try {

        const respuesta = await fetch(
            `${API}/pedidos/${pedidoACancelar}`,
            {
                method: "DELETE"
            }
        );

        const datos = await respuesta.json();


        if (!respuesta.ok) {

            mostrarMensaje(
                datos.mensaje,
                true
            );

            cerrarVentanaConfirmacion();

            return;
        }


        mostrarMensaje(
            datos.mensaje
        );


        cerrarVentanaConfirmacion();

        await cargarPedidos();

    } catch (error) {

        mostrarMensaje(
            "Error al cancelar el pedido",
            true
        );

        cerrarVentanaConfirmacion();
    }
});


// =============================
// CERRAR CONFIRMACIÓN
// =============================

const cerrarVentanaConfirmacion = () => {

    modalConfirmacion.classList.remove("activo");

    pedidoACancelar = null;
};


cerrarConfirmacion.addEventListener(
    "click",
    cerrarVentanaConfirmacion
);


btnCancelarConfirmacion.addEventListener(
    "click",
    cerrarVentanaConfirmacion
);


modalConfirmacion.addEventListener("click", (event) => {

    if (event.target === modalConfirmacion) {

        cerrarVentanaConfirmacion();
    }
});


// =============================
// CUENTA POR MESA
// =============================

const verCuenta = async (mesa) => {

    try {

        const respuesta = await fetch(
            `${API}/pedidos/mesa/${mesa}/total`
        );

        const datos = await respuesta.json();


        if (!respuesta.ok) {

            mostrarMensaje(
                datos.mensaje,
                true
            );

            return;
        }


        const totalFormateado =
            Number(datos.Total).toLocaleString("es-AR");


        modalTitulo.textContent =
            `Cuenta de la Mesa ${datos.Mesa}`;

        modalTotal.textContent =
            `$${totalFormateado}`;

        modalCuenta.classList.add("activo");

    } catch (error) {

        mostrarMensaje(
            "Error al obtener la cuenta de la mesa",
            true
        );
    }
};


// =============================
// CERRAR MODAL
// =============================

const cerrarVentanaCuenta = () => {

    modalCuenta.classList.remove("activo");
};


cerrarModal.addEventListener(
    "click",
    cerrarVentanaCuenta
);


btnAceptarCuenta.addEventListener(
    "click",
    cerrarVentanaCuenta
);


modalCuenta.addEventListener("click", (event) => {

    if (event.target === modalCuenta) {

        cerrarVentanaCuenta();
    }
});


// =============================
// FILTROS
// =============================

botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        filtroActual = boton.dataset.filtro;


        botonesFiltro.forEach(b => {

            b.classList.remove("activo");

        });


        boton.classList.add("activo");


        mostrarPedidos();
    });
});


// =============================
// MENSAJES
// =============================

const mostrarMensaje = (
    texto,
    esError = false
) => {

    mensaje.textContent = texto;


    mensaje.style.color =
        esError
            ? "red"
            : "green";


    setTimeout(() => {

        mensaje.textContent = "";

    }, 4000);
};


// =============================
// INICIO
// =============================

cargarPlatos();
cargarPedidos();