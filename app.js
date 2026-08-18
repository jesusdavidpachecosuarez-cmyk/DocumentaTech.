// ==========================================
// DOCUMENTATECH S.A.S.
// SISTEMA DE RADICACIÓN DOCUMENTAL
// ==========================================


const PREFIJO = "DT";


// ==========================================
// CARGAR RADICADOS
// ==========================================

let radicados =
    JSON.parse(
        localStorage.getItem("radicadosDocumentaTech")
    ) || [];


// ==========================================
// ELEMENTOS HTML
// ==========================================

const form =
    document.getElementById("formRadicado");

const resultado =
    document.getElementById("resultado");

const ticket =
    document.getElementById("ticket");

const cuerpoTabla =
    document.getElementById("cuerpoTabla");

const buscador =
    document.getElementById("buscador");

const filtroTipo =
    document.getElementById("filtroTipo");


// ==========================================
// GENERAR NÚMERO DE RADICADO
// ==========================================

function generarNumeroRadicado() {

    const año =
        new Date().getFullYear();

    const radicadosAño =
        radicados.filter(
            r => r.numero.startsWith(
                `${PREFIJO}-${año}-`
            )
        );

    const siguiente =
        radicadosAño.length + 1;

    const consecutivo =
        siguiente
            .toString()
            .padStart(4, "0");

    return `${PREFIJO}-${año}-${consecutivo}`;
}


// ==========================================
// GUARDAR INFORMACIÓN
// ==========================================

function guardarDatos() {

    localStorage.setItem(
        "radicadosDocumentaTech",
        JSON.stringify(radicados)
    );
}


// ==========================================
// FECHA ACTUAL
// ==========================================

function obtenerFechaActual() {

    const ahora = new Date();

    return ahora.toLocaleDateString(
        "es-CO",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    )
    + " - " +
    ahora.toLocaleTimeString(
        "es-CO"
    );
}


// ==========================================
// CREAR RADICADO
// ==========================================

form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const nuevoRadicado = {

            numero:
                generarNumeroRadicado(),

            tipo:
                document.getElementById(
                    "tipoDocumento"
                ).value,

            remitente:
                document.getElementById(
                    "remitente"
                ).value,

            destinatario:
                document.getElementById(
                    "destinatario"
                ).value,

            asunto:
                document.getElementById(
                    "asunto"
                ).value,

            folios:
                document.getElementById(
                    "folios"
                ).value,

            fecha:
                obtenerFechaActual()
        };


        radicados.push(
            nuevoRadicado
        );


        guardarDatos();


        mostrarTicket(
            nuevoRadicado
        );


        renderizarTabla();


        actualizarEstadisticas();


        form.reset();


        document.getElementById(
            "folios"
        ).value = 1;

    }
);


// ==========================================
// MOSTRAR COMPROBANTE
// ==========================================

function mostrarTicket(r) {

    resultado.style.display =
        "block";


    ticket.innerHTML = `

        <p>
            <strong>
                N° Radicado:
            </strong>

            ${r.numero}
        </p>


        <p>
            <strong>
                Tipo:
            </strong>

            ${r.tipo}
        </p>


        <p>
            <strong>
                Remitente:
            </strong>

            ${r.remitente}
        </p>


        <p>
            <strong>
                Destinatario:
            </strong>

            ${r.destinatario}
        </p>


        <p>
            <strong>
                Asunto:
            </strong>

            ${r.asunto}
        </p>


        <p>
            <strong>
                Número de folios:
            </strong>

            ${r.folios}
        </p>


        <p>
            <strong>
                Fecha y hora:
            </strong>

            ${r.fecha}
        </p>

    `;


    resultado.scrollIntoView({
        behavior: "smooth"
    });
}


// ==========================================
// TABLA
// ==========================================

function renderizarTabla() {

    cuerpoTabla.innerHTML = "";


    const texto =
        buscador.value.toLowerCase();

    const tipo =
        filtroTipo.value;


    const datosFiltrados =
        radicados.filter(
            r => {

                const coincideTexto =

                    r.numero
                        .toLowerCase()
                        .includes(texto)

                    ||

                    r.remitente
                        .toLowerCase()
                        .includes(texto)

                    ||

                    r.destinatario
                        .toLowerCase()
                        .includes(texto)

                    ||

                    r.asunto
                        .toLowerCase()
                        .includes(texto);


                const coincideTipo =

                    tipo === "" ||
                    r.tipo === tipo;


                return (
                    coincideTexto &&
                    coincideTipo
                );

            }
        );


    datosFiltrados
        .slice()
        .reverse()
        .forEach(
            r => {

                const fila =
                    document.createElement(
                        "tr"
                    );


                fila.innerHTML = `

                    <td>
                        ${r.numero}
                    </td>

                    <td>
                        ${r.tipo}
                    </td>

                    <td>
                        ${r.remitente}
                    </td>

                    <td>
                        ${r.destinatario}
                    </td>

                    <td>
                        ${r.asunto}
                    </td>

                    <td>
                        ${r.fecha}
                    </td>

                    <td>
                        ${r.folios}
                    </td>

                `;


                cuerpoTabla.appendChild(
                    fila
                );

            }
        );


    if (
        datosFiltrados.length === 0
    ) {

        cuerpoTabla.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    style="text-align:center;"
                >

                    No hay radicados
                    registrados.

                </td>

            </tr>

        `;

    }

}


// ==========================================
// BUSCADOR
// ==========================================

buscador.addEventListener(
    "input",
    renderizarTabla
);


filtroTipo.addEventListener(
    "change",
    renderizarTabla
);


// ==========================================
// ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    document.getElementById(
        "totalRadicados"
    ).textContent =
        radicados.length;


    document.getElementById(
        "totalEntradas"
    ).textContent =

        radicados.filter(
            r => r.tipo === "Entrada"
        ).length;


    document.getElementById(
        "totalSalidas"
    ).textContent =

        radicados.filter(
            r => r.tipo === "Salida"
        ).length;


    document.getElementById(
        "totalInternos"
    ).textContent =

        radicados.filter(
            r => r.tipo === "Interno"
        ).length;
}


// ==========================================
// IMPRIMIR
// ==========================================

function imprimirRadicado() {

    window.print();

}


// ==========================================
// INICIAR SISTEMA
// ==========================================

renderizarTabla();

actualizarEstadisticas();
