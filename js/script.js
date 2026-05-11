const BASE_PRICE = 20000; 

// Tabla de recargos: [blanco, negro, rojo] 
const recargos = {
    "1": [0, 9000, 0],           
    "2": [4000, 13000, 16000],   
    "3": [6000, 17000, 19000]    
};

function actualizarImagen() {
    const color = document.getElementById('color').value;
    // Corrección de backticks para la ruta [cite: 5]
    document.getElementById('imgZapatilla').src = `img/${color}.jpg`;
}

function toggleDireccion() {
    const entrega = document.getElementById('entrega').value;
    const seccion = document.getElementById('seccionDespacho');
    seccion.style.display = (entrega === 'domicilio') ? 'block' : 'none';
}

function realizarCompra() {
    const color = document.getElementById('color').value;
    const tallaVal = document.getElementById('talla').value;
    const tallaTxt = document.getElementById('talla').options[document.getElementById('talla').selectedIndex].text;
    const entrega = document.getElementById('entrega').value;

    
    let colorIndex = 0;
    if (color === 'negro') colorIndex = 1;
    if (color === 'rojo') colorIndex = 2;

    // 2. Calcular precio de la zapatilla (Base + Recargo) [cite: 6, 14]
    const recargoZapatilla = recargos[tallaVal][colorIndex];
    const precioFinalZapatilla = BASE_PRICE + recargoZapatilla;

    // 3. Calcular entrega y obtener datos [cite: 9, 15, 16]
    let valorEntrega = 0;
    let datosEntrega = "Retiro en domicilio de la vendedora";

    if (entrega === 'domicilio') {
        valorEntrega = 4000;
        const direccion = document.getElementById('direccion').value;
        const telefono = document.getElementById('telefono').value;
        datosEntrega = `Dirección: ${direccion}, Teléfono: ${telefono}`;
    }

    // 4. Calcular Total Final [cite: 17]
    const totalPagar = precioFinalZapatilla + valorEntrega;

    // 5. Imprimir resumen en pantalla 
    const resumenDiv = document.getElementById('resumen');
    resumenDiv.innerHTML = `
        <div class="card p-3 shadow-sm">
            <h4 class="text-success">Compra Realizada</h4>
            <ul class="list-unstyled">
                <li><strong>Color:</strong> ${color.charAt(0).toUpperCase() + color.slice(1)}</li>
                <li><strong>Talla:</strong> ${tallaTxt}</li>
                <li><strong>Precio final zapatilla:</strong> $${precioFinalZapatilla.toLocaleString()}</li>
                <li><strong>Valor de entrega:</strong> $${valorEntrega.toLocaleString()}</li>
                <li><strong>Datos de entrega:</strong> ${datosEntrega}</li>
            </ul>
            <hr>
            <h5><strong>Total a pagar: $${totalPagar.toLocaleString()}</strong></h5>
        </div>
    `;
}