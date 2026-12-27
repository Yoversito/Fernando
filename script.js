// Datos de productos CON VENTAS YA DEFINIDAS
// Datos de productos CON VENTAS YA DEFINIDAS
const productos = [
    { nombre: 'Desodorante Axe', cantidad: 12, precioCompra: 9.90, precioVenta: 16, vendido: 12 },
    { nombre: 'Desodorante Dove F.', cantidad: 12, precioCompra: 11.50, precioVenta: 16, vendido: 12 },
    { nombre: 'Desodorante Dove M.', cantidad: 12, precioCompra: 11.50, precioVenta: 16, vendido: 6 },
    { nombre: 'Desodorante Nivea', cantidad: 12, precioCompra: 10.50, precioVenta: 16, vendido: 6 },
    { nombre: 'Desodorante Rexona', cantidad: 12, precioCompra: 10.50, precioVenta: 15, vendido: 3 },
    { nombre: 'Shampoo Hys 375 ml', cantidad: 12, precioCompra: 15.50, precioVenta: 19, vendido: 12 },
    { nombre: 'Shampoo Hys 650 ml', cantidad: 6, precioCompra: 23.50, precioVenta: 27, vendido: 6 },
    { nombre: 'Shampoo Pantene 400 ml', cantidad: 12, precioCompra: 15.50, precioVenta: 19, vendido: 12 },
    { nombre: 'Shampoo Sedal 340 ml', cantidad: 12, precioCompra: 9.50, precioVenta: 14, vendido: 12 },
    { nombre: 'Shampoo Ego', cantidad: 12, precioCompra: 14.50, precioVenta: 19, vendido: 12 },
    { nombre: 'Shampoo Clear', cantidad: 12, precioCompra: 13.50, precioVenta: 18, vendido: 12 },
    { nombre: 'Shampoo Amarás', cantidad: 6, precioCompra: 13.50, precioVenta: 16, vendido: 6 },
    { nombre: 'Jabón Protex', cantidad: 12, precioCompra: 3.38, precioVenta: 4.50, vendido: 12 },
    { nombre: 'Jabón Palmolive', cantidad: 12, precioCompra: 3.04, precioVenta: 4.50, vendido: 12 },
    { nombre: 'Jabón Moncler', cantidad: 12, precioCompra: 3.71, precioVenta: 4.50, vendido: 12 },
    { nombre: 'Jabón Camay', cantidad: 12, precioCompra: 2.88, precioVenta: 4, vendido: 12 },
    { nombre: 'Jabón Dove', cantidad: 12, precioCompra: 3.38, precioVenta: 4.50, vendido: 12 },
    { nombre: 'Alcohol Pequeño 70°', cantidad: 24, precioCompra: 1.04, precioVenta: 2.50, vendido: 24 },
    { nombre: 'Alcohol Pequeño 96°', cantidad: 24, precioCompra: 1.13, precioVenta: 2.50, vendido: 24 },
    { nombre: 'Agua Azahar', cantidad: 12, precioCompra: 0.88, precioVenta: 2, vendido: 12 },
    { nombre: 'Agua Oxigenada', cantidad: 12, precioCompra: 0.88, precioVenta: 2, vendido: 12 },
    { nombre: 'Vinagre Tipo Bully', cantidad: 24, precioCompra: 1.13, precioVenta: 2, vendido: 24 },
    { nombre: 'Aceite de Coco', cantidad: 24, precioCompra: 0.96, precioVenta: 2, vendido: 24 },
    { nombre: 'Violeta', cantidad: 24, precioCompra: 0.96, precioVenta: 2, vendido: 24 },
    { nombre: 'Aceite Rosado', cantidad: 12, precioCompra: 1.04, precioVenta: 2.50, vendido: 12 },
    { nombre: 'Alcohol Yodado', cantidad: 12, precioCompra: 0.96, precioVenta: 1.50, vendido: 12 },
    { nombre: 'Gel Ego', cantidad: 12, precioCompra: 3.25, precioVenta: 6, vendido: 12 },
    { nombre: 'Ponds Pte. Pequeño', cantidad: 6, precioCompra: 11.17, precioVenta: 15, vendido: 6 },
    { nombre: 'Ponds Sachet', cantidad: 40, precioCompra: 0.93, precioVenta: 1.50, vendido: 40 },
];

// Adelantos SOLO para Fernando
let adelantosFernando = [
    { monto: 300, fecha: "12/12/2025" },
    { monto: 8, fecha: "28/12/2025" },
    { monto: 100, fecha: "18/01/2026" },
    { monto: 120, fecha: "27/01/2026" },
    { monto: 100, fecha: "14/02/2026" },
    { monto: 100, fecha: "27/03/2026" },
    { monto: 100, fecha: "04/03/2026" },
    { monto: 200, fecha: "21/03/2026" },
    { monto: 200, fecha: "08/04/2026" },
    { monto: 50, fecha: "22/04/2026" },
    { monto: 15, fecha: "22/05/2026" },
    { monto: 150, fecha: "30/05/2026" },
    { monto: 120, fecha: "21/06/2026" },
    { monto: 250, fecha: "06/07/2026" },
    { monto: 100, fecha: "12/07/2026" },
    { monto: 150, fecha: "30/08/2026" },
    { monto: 50, fecha: "14/09/2026" },
     { monto: 50, fecha: "23/09/2026" },
    { monto: 100, fecha: "01/10/2026" },
    { monto: 100, fecha: "16/11/2026" },
    { monto: 100, fecha: "27/12/2026" },
];


// Función PRINCIPAL que calcula TODO
function calcularYMostrarTodo() {
    console.log("Ejecutando cálculos...");

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    };
    
    let totalBruto = 0;
    let totalNeto = 0;
    let totalInversion = 0;
    const tableBody = document.getElementById('productTable');

    // Limpiar tabla
    tableBody.innerHTML = '';

    // 1. CALCULAR GANANCIAS DE PRODUCTOS (igual que antes)
    const productosOrdenados = [...productos].sort((a, b) => {
        const stockA = a.cantidad - a.vendido;
        const stockB = b.cantidad - b.vendido;
        return (stockA === 0) - (stockB === 0);
    });

    productosOrdenados.forEach((producto, index) => {
        const stockActual = producto.cantidad - producto.vendido;
        const subtotalCompra = producto.precioCompra * producto.cantidad;
        const gananciaNeta = producto.vendido > 0 ? 
            (producto.precioVenta - producto.precioCompra) * producto.vendido : 0;
        const gananciaBruta = producto.vendido > 0 ? 
            producto.precioVenta * producto.vendido : 0;

        totalBruto += gananciaBruta;
        totalNeto += gananciaNeta;
        totalInversion += subtotalCompra;

        // Crear fila
        const row = document.createElement('tr');
        if (stockActual === 0) {
            row.classList.add('stock-empty');
        }
        row.innerHTML = `
            <td class="text-start">${producto.nombre}</td>
            <td class="text-center">${producto.cantidad}</td>
            <td class="text-center">${producto.vendido}</td>
            <td class="text-center">${stockActual}</td>
            <td class="text-center">S/. ${producto.precioCompra.toFixed(2)}</td>
            <td class="text-center">S/. ${subtotalCompra.toFixed(2)}</td>
            <td class="text-center">${producto.precioVenta > 0 ? 'S/. ' + producto.precioVenta.toFixed(2) : 'Por definir'}</td>
            <td class="text-center text-success fw-bold">S/. ${gananciaBruta.toFixed(2)}</td>
            <td class="text-center text-success fw-bold">S/. ${gananciaNeta.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });

    // 2. MOSTRAR TOTALES EN TABLA PRINCIPAL
    setText('totalBruto', totalBruto.toFixed(2));
    setText('totalNeto', totalNeto.toFixed(2));
    setText('totalInversion', totalInversion.toFixed(2));

    // 3. CALCULAR DISTRIBUCIÓN (según tu explicación)
    // Yover recibe 40% de la ganancia NETA
    const yoverRecibe = totalNeto * 0.40;
    
    // Fernando recibe la ganancia BRUTA menos lo que recibe Yover
    const fernandoAntesAdelantos = totalBruto - yoverRecibe;
    
    // Total de adelantos de Fernando
    const totalAdelantosFernando = adelantosFernando.reduce((sum, adelanto) => sum + adelanto.monto, 0);
    
    // Fernando recibe lo que le corresponde menos sus adelantos
    const fernandoFinal = fernandoAntesAdelantos - totalAdelantosFernando;
    
    // Total dinero a distribuir
    const totalADistribuir = totalBruto;

    // 4. MOSTRAR EN LA DISTRIBUCIÓN DE GANANCIAS (¡Aquí es donde quieres que se muestre!)
    // Sección Fernando
    setText('fernandoBruto', `S/. ${totalBruto.toFixed(2)}`);
    setText('fernandoMenosYover', `- S/. ${yoverRecibe.toFixed(2)}`);
    setText('fernandoMenosAdelantos', `- S/. ${totalAdelantosFernando.toFixed(2)}`);
    setText('fernandoTotal', `S/. ${fernandoFinal.toFixed(2)}`);
    
    // Sección Yover
    setText('gananciaNetaTotal', `S/. ${totalNeto.toFixed(2)}`);
    setText('yoverPorcentaje', `S/. ${yoverRecibe.toFixed(2)} (40%)`);
    setText('yoverTotal', `S/. ${yoverRecibe.toFixed(2)}`);
    
    // 5. MOSTRAR EN CONTROL DE ADELANTOS
    setText('totalFernandoAdvances', `S/. ${totalAdelantosFernando.toFixed(2)}`);
    
    // 6. MOSTRAR EN RESUMEN FINAL
    setText('finalBruto', `S/. ${totalBruto.toFixed(2)}`);
    setText('finalNeto', `S/. ${totalNeto.toFixed(2)}`);
    setText('finalFernandoBalance', `S/. ${fernandoFinal.toFixed(2)}`);
    setText('finalYoverBalance', `S/. ${yoverRecibe.toFixed(2)}`);
    setText('totalADistribuir', `S/. ${totalADistribuir.toFixed(2)}`);
    
    // 7. MOSTRAR LISTA DE ADELANTOS
    actualizarListaAdelantos();
    
    console.log("Cálculos completados:");
    console.log("Total Bruto:", totalBruto.toFixed(2));
    console.log("Total Neto:", totalNeto.toFixed(2));
    console.log("Yover recibe:", yoverRecibe.toFixed(2));
    console.log("Fernando final:", fernandoFinal.toFixed(2));
}

// Función para mostrar lista de adelantos
function actualizarListaAdelantos() {
    const historyContainer = document.getElementById('advancesHistory');
    historyContainer.innerHTML = '';
    
    if (adelantosFernando.length === 0) {
        historyContainer.innerHTML = `
            <div class="list-group-item text-center text-muted">
                No hay adelantos registrados
            </div>
        `;
        return;
    }
    
    adelantosFernando.forEach((adelanto, index) => {
        const listItem = document.createElement('div');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center py-2';
        
        const fecha = adelanto.fecha || `Adelanto ${index + 1}`;
        
        listItem.innerHTML = `
            <div>
                <span class="badge bg-primary me-2">Fernando</span>
                <small class="text-muted">${fecha}</small>
            </div>
            <div>
                <span class="fw-bold">S/. ${adelanto.monto.toFixed(2)}</span>
            </div>
        `;
        historyContainer.appendChild(listItem);
    });
}

// Función para actualizar fecha
function actualizarFechaHora() {
    const now = new Date();
    const options = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    };
    const dateTimeStr = now.toLocaleString('es-ES', options);
    document.getElementById('currentDateTime').textContent = dateTimeStr;
}

// Cuando la página cargue, calcular TODO automáticamente
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado, ejecutando cálculos automáticos...");
    
    // 1. Calcular y mostrar todo
    calcularYMostrarTodo();
    
    // 2. Actualizar fecha
    actualizarFechaHora();
    
    // 3. Año actual
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // 4. Botón de actualizar (solo para forzar recalcular)
    const refreshButton = document.getElementById('refreshData');
    if (refreshButton) {
        refreshButton.addEventListener('click', function() {
            calcularYMostrarTodo();
            actualizarFechaHora();
            this.innerHTML = '<i class="fas fa-sync-alt fa-spin me-1"></i> Actualizando...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-sync-alt me-1"></i> Actualizar datos';
            }, 1000);
        });
    }
    
    console.log("Todo listo, cálculos mostrados en pantalla.");
});

// Funciones para modificar desde la consola (opcional)
window.actualizarVentas = function(nuevasVentas) {
    if (nuevasVentas.length === productos.length) {
        nuevasVentas.forEach((venta, index) => {
            productos[index].vendido = venta;
        });
        calcularYMostrarTodo();
    }
};

window.actualizarAdelantos = function(nuevosAdelantos) {
    adelantosFernando = [...nuevosAdelantos];
    calcularYMostrarTodo();
};
