let productos = [
    { 
        name: "Creatina Monohidratada", price: 800, cost: 200, img: "imagen/creatina.png", stock: 10, id: 0,
        details: {
            peso: "300g (Neto)",
            servicios: "60 servicios (5g por scoop)",
            prep: "Mezclar 1 scoop en 200ml de agua o jugo.",
            uso: "Tomar antes o después del entrenamiento. Consumo diario recomendado."
        }
    },
    { 
        name: "Proteína Whey Premium", price: 900, cost: 350, img: "imagen/proteina.png", stock: 5, id: 1,
        details: {
            peso: "900g (2 lbs)",
            servicios: "30 servicios (30g por scoop)",
            prep: "Mezclar 1 scoop en 250ml de agua fría o leche descremada.",
            uso: "Ideal para post-entrenamiento para recuperación muscular."
        }
    },
    { 
        name: "Pre-Entreno Furia Max", price: 750, cost: 150, img: "imagen/preentreno.png", stock: 0, id: 2,
        details: {
            peso: "300g",
            servicios: "40 servicios",
            prep: "Mezclar 1/2 o 1 scoop en agua 20 minutos antes de entrenar.",
            uso: "Energía extrema. No consumir 4 horas antes de dormir."
        }
    }, 
    { 
        name: "Aminoácidos BCAA", price: 850, cost: 230, img: "imagen/jugo.png", stock: 15, id: 3,
        details: {
            peso: "400g",
            servicios: "50 servicios",
            prep: "Mezclar 1 scoop en tu botella de agua.",
            uso: "Beber durante el entrenamiento (Intra-workout) para evitar fatiga."
        }
    },
    { 
        name: "Óxido Nítrico Avanzado", price: 680, cost: 300, img: "imagen/whey.png", stock: 8, id: 4,
        details: {
            peso: "120 cápsulas",
            servicios: "30 días",
            prep: "Ingerir con abundante agua.",
            uso: "Tomar 4 cápsulas 30 min antes de entrenar para mayor bombeo."
        }
    },
    { 
        name: "Quemador de Grasa", price: 900, cost: 180, img: "imagen/creatina100.png", stock: 3, id: 5,
        details: {
            peso: "60 cápsulas",
            servicios: "30 días",
            prep: "Ingerir con agua, preferiblemente en ayunas.",
            uso: "Tomar 1 cápsula por la mañana y 1 antes del almuerzo."
        }
    },
];
let carrito = [];
let comprasCount = 0; 
let history = []; 
let currentUser = "";
let userHistory = []; 
loadData();
function saveData() {
    localStorage.setItem('productos', JSON.stringify(productos));
    localStorage.setItem('history', JSON.stringify(history));
    localStorage.setItem('userHistory', JSON.stringify(userHistory));
}
function loadData() {
    const savedProducts = localStorage.getItem('productos');
    const savedHistory = localStorage.getItem('history');
    const savedUserHistory = localStorage.getItem('userHistory');
    if (savedProducts) {
        const loadedProducts = JSON.parse(savedProducts);
        productos = productos.map(originalProd => {
            const loadedProd = loadedProducts.find(p => p.id === originalProd.id);
            return loadedProd ? { ...originalProd, stock: loadedProd.stock } : originalProd;
        });
    }
    if (savedHistory) {
        history = JSON.parse(savedHistory);
    }
    if (savedUserHistory) {
        userHistory = JSON.parse(savedUserHistory);
    }
}
function registrarUsuario(email) {
    const now = new Date();
    const formattedTime = `${now.toLocaleDateString('es-BO')} ${now.toLocaleTimeString('es-BO')}`;
    
    userHistory.unshift({ 
        email: email, 
        time: formattedTime 
    });
    
    saveData();
}
function togglePasswordVisibility() {
    const passInput = document.getElementById('passInput');
    const toggleIcon = document.querySelector('.toggle-password');
    if (passInput.type === 'password') {
        passInput.type = 'text';
        toggleIcon.innerHTML = '&#x1F440;'; 
    } else {
        passInput.type = 'password';
        toggleIcon.innerHTML = '&#x1F441;'; 
    }
}
function iniciarSesion() {
    const email = document.getElementById('emailInput').value;
    const pass = document.getElementById('passInput').value;
    const errorMsg = document.getElementById('emailError');
    if (!email.toLowerCase().endsWith('@gmail.com')) {
        errorMsg.textContent = "Ingrese su correo electrónico (debe terminar en @gmail.com)";
        errorMsg.style.display = 'block';
        return;
    }
    errorMsg.style.display = 'none';
    if(email && pass) {
        currentUser = email; 
        document.getElementById('user-display').textContent = currentUser;
        registrarUsuario(email); 
        document.getElementById('login-screen').style.display = 'none';    
        const welcome = document.getElementById('welcome-animation');
        welcome.style.display = 'flex';
        welcome.style.animation = 'fadeIn 1s';
        setTimeout(() => {
            welcome.style.display = 'none';
            document.getElementById('main-app').style.display = 'block';
            renderizarProductos();
        }, 3000);
    } 
}
function renderizarProductos() {
    const container = document.getElementById('product-list');
    container.innerHTML = ''; 
    productos.forEach((prod, index) => {
        const isAgotado = prod.stock <= 0;
        const stockText = isAgotado 
            ? '<span class="stock-agotado">AGOTADO</span>' 
            : `<span class="stock-disponible">Quedan: ${prod.stock}</span>`;
        const card = document.createElement('div');
        card.className = 'product-card';
        const imgHtml = `<img src="${prod.img}" class="product-img" onerror="this.src='https://via.placeholder.com/150?text=Producto'">`;
        card.innerHTML = `
            <div class="info-btn" onclick="verInfo(${prod.id})">!</div>
            ${imgHtml}
            <h3>${prod.name}</h3>
            ${stockText}
            <p class="price">${prod.price} Bs</p>
            <label>Cantidad:</label>
            <input type="number" id="cant-${index}" value="1" min="1" ${isAgotado ? 'disabled' : ''} style="width: 50px;">
            <button class="btn-animado" ${isAgotado ? 'disabled' : ''} onclick="agregarAlCarrito(${index})">${isAgotado ? 'AGOTADO' : 'Agregar al Carrito'}</button>
        `;
        container.appendChild(card);
    });
}
function verInfo(id) {
    const prod = productos.find(p => p.id === id);
    if(prod && prod.details) {
        document.getElementById('info-title').textContent = prod.name;
        document.getElementById('info-body').innerHTML = `
            <strong>Presentación/Peso:</strong> ${prod.details.peso}<br><br>
            <strong>Rendimiento:</strong> ${prod.details.servicios}<br><br>
            <strong>¿Cómo preparar?:</strong> ${prod.details.prep}<br><br>
            <strong>Modo de uso:</strong> ${prod.details.uso}
        `;
        document.getElementById('info-modal').style.display = 'flex';
    }
}
function toggleMenu() {
    const menu = document.getElementById('menuDropdown');
    menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}
function agregarAlCarrito(index) {
    const cantidad = parseInt(document.getElementById(`cant-${index}`).value);
    const producto = productos[index];
    if (cantidad <= 0 || isNaN(cantidad)) {
        alert("Ingrese una cantidad válida.");
        return;
    }
    if (cantidad > producto.stock) {
        alert(`Solo quedan ${producto.stock} unidades de ${producto.name}.`);
        return;
    }
    const totalLinea = producto.price * cantidad;
    producto.stock -= cantidad; 
    carrito.push({ name: producto.name, price: producto.price, qty: cantidad, total: totalLinea, cost: producto.cost, id: producto.id });
    const carritoSection = document.getElementById('carrito-section');
    carritoSection.classList.add('pulse-cart');
    setTimeout(() => {
        carritoSection.classList.remove('pulse-cart');
    }, 500);
    saveData(); 
    actualizarCarrito();
    renderizarProductos(); 
    alert(`${cantidad}x ${producto.name} añadido al carrito.`);
}
function actualizarCarrito() {
    const lista = document.getElementById('cart-items');
    const totalSpan = document.getElementById('totalPrice');
    lista.innerHTML = '';
    let granTotal = 0;
    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} x${item.qty} - ${item.total} Bs`;
        li.style.borderBottom = "1px solid #ddd";
        li.style.padding = "5px";
        lista.appendChild(li);
        granTotal += item.total;
    });
    totalSpan.textContent = granTotal;
    if (carrito.length === 0) {
        lista.innerHTML = '<li>Tu carrito está vacío.</li>';
    }
}
function calcularCambio() {
    const total = parseInt(document.getElementById('totalPrice').textContent);
    const pagado = parseInt(document.getElementById('payAmount').value);
    const resultado = document.getElementById('changeResult');
    if (total === 0) {
        resultado.style.color = "red";
        resultado.textContent = "El carrito está vacío.";
        return;
    }
    if (!pagado || isNaN(pagado)) {
        resultado.textContent = "Ingrese el monto a pagar.";
        return;
    }
    if (pagado === total) {
        resultado.style.color = "green";
        resultado.textContent = `¡Gracias por su compra!`;
        registrarCompra(total); 
        carrito = [];
        document.getElementById('payAmount').value = '';
        setTimeout(actualizarCarrito, 3000);
        comprasCount++;
        if (comprasCount === 3 || (comprasCount > 10 && (comprasCount - 10) % 5 === 0)) {
            setTimeout(abrirRatingModal, 3500);
        }
    } else if (pagado > total) {
        resultado.style.color = "red";
        resultado.textContent = `El pago debe ser EXACTO (${total} Bs). No se devuelve cambio.`;
    } else {
        resultado.style.color = "red";
        resultado.textContent = `Falta dinero. Faltan: ${total - pagado} Bs`;
    }
}
function abrirRatingModal() {
    document.getElementById('rating-modal').style.display = 'flex';
    document.getElementById('rating-message').textContent = '';
    document.querySelectorAll('.rating span').forEach(star => {
        star.classList.remove('selected');
    });
}
function calificar(ratingValue) {
    document.querySelectorAll('.rating span').forEach(star => {
        star.classList.remove('selected');
        if (parseInt(star.dataset.value) <= ratingValue) {
            star.classList.add('selected');
        }
    });
    document.getElementById('rating-message').textContent = `¡Gracias por tu calificación de ${ratingValue} estrellas!`;
    setTimeout(cerrarModales, 2000);
}
function abrirTrabajadores() {
    toggleMenu(); 
    document.getElementById('worker-modal').style.display = 'flex';
    document.getElementById('worker-login').style.display = 'block';
    document.getElementById('worker-panel').style.display = 'none';
    document.getElementById('worker-pass').value = '';

    showTab('stock-tab'); 
}
function verificarTrabajador() {
    const clave = document.getElementById('worker-pass').value;
    if(clave === "1234") { 
        document.getElementById('worker-login').style.display = 'none';
        document.getElementById('worker-panel').style.display = 'block';
        cargarInventarioCompleto();
        loadHistory();
        loadEarningsReport(); 
    } else {
        alert("Clave de administrador incorrecta");
    }
}
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active-tab');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active-tab');
    document.querySelector(`.tab-buttons button[onclick*="${tabId}"]`).classList.add('active');
    if (tabId === 'earnings-tab') {
        loadEarningsReport();
    } else if (tabId === 'stock-tab') {
        cargarInventarioCompleto();
    }
}
function cargarInventarioCompleto() {
    const listaCompleta = document.getElementById('stock-list-full');
    listaCompleta.innerHTML = '';
    productos.forEach((prod) => {
        const li = document.createElement('li');
        const ganancia = (prod.price - prod.cost).toFixed(2);
        li.innerHTML = `
            <strong>${prod.name}</strong> (Stock: ${prod.stock} uds. | Estado: ${prod.stock <= 5 ? '<span style="color:#CC0000; font-weight:bold;">Bajo</span>' : '<span style="color:#008000; font-weight:bold;">Normal</span>'})
            <br>
            <small>Costo unitario: ${prod.cost} Bs | Ganancia unitaria: <span style="color:green;">${ganancia} Bs</span></small>
            <div style="margin-top: 5px;">
                <input type="number" id="refill-qty-${prod.id}" min="1" value="10" style="width: 60px; display: inline-block;">
                <button class="btn-animado btn-refill" onclick="refillStock(${prod.id})">Añadir Stock</button>
            </div>
        `;
        listaCompleta.appendChild(li);
    });
}
function refillStock(productId) {
    const input = document.getElementById(`refill-qty-${productId}`);
    const cantidad = parseInt(input.value) || 0;
    const prod = productos.find(p => p.id === productId);
    if (prod && cantidad > 0) {
        prod.stock += cantidad; 
        saveData(); 
        alert(`Se han añadido ${cantidad} unidades a ${prod.name}. Stock actual: ${prod.stock}.`);
        renderizarProductos();
        cargarInventarioCompleto();
        input.value = 10; 
    } else {
        alert("Ingrese una cantidad válida para rellenar.");
    }
}
function registrarCompra(total) {
    let detalle = carrito.map(item => `${item.name} (${item.qty}u)`);
    let gananciaTotal = carrito.reduce((sum, item) => sum + (item.total - (item.cost * item.qty)), 0);
    let totalCosto = carrito.reduce((sum, item) => sum + (item.cost * item.qty), 0);
    history.unshift({
        id: history.length + 1,
        date: new Date().toLocaleDateString('es-BO'),
        time: new Date().toLocaleTimeString('es-BO'),
        total: total,
        costo: totalCosto, 
        ganancia: gananciaTotal.toFixed(2),
        items: detalle.join(', ')
    });
    saveData(); 
    loadHistory(); 
    loadEarningsReport();
}
function loadHistory() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    const totalCompras = history.length;
    if (totalCompras === 0) {
        historyList.innerHTML = '<li>Aún no hay compras registradas.</li>';
        return;
    }
    const header = document.createElement('li');
    header.innerHTML = `
        <h4 style="color: #003366; margin: 0;">Total de Compras Realizadas: ${totalCompras}</h4>
        <p style="border-bottom: 2px solid #003366; padding-bottom: 5px;"></p>
    `;
    historyList.appendChild(header);
    history.forEach(record => {
        const li = document.createElement('li');
        li.innerHTML = `
            [#${record.id}] **${record.date} ${record.time}** - Total: ${record.total} Bs
            <br>
            <small>Items: ${record.items} | Ganancia: <span style="color:green; font-weight:bold;">${record.ganancia} Bs</span></small>
        `;
        historyList.appendChild(li);
    });
}
function loadEarningsReport() {
    const totalVentas = history.reduce((sum, record) => sum + record.total, 0);
    const totalCostos = history.reduce((sum, record) => sum + record.costo, 0);
    const gananciaNeta = totalVentas - totalCostos;

    document.getElementById('totalVentas').textContent = `${totalVentas.toFixed(2)} Bs`;
    document.getElementById('totalCostos').textContent = `${totalCostos.toFixed(2)} Bs`;
    document.getElementById('gananciaNeta').textContent = `${gananciaNeta.toFixed(2)} Bs`;
}
function resetHistory() {
    if (confirm("¿Estás seguro de que quieres REINICIAR el historial de ventas y ganancias? Esta acción es irreversible.")) {
        history = [];
        saveData();
        loadHistory();
        loadEarningsReport();
        alert("Historial de ventas reiniciado correctamente.");
    }
}
function abrirAlmacen() {
    toggleMenu();
    const listaAlmacen = document.getElementById('storage-list');
    listaAlmacen.innerHTML = '';
    productos.forEach(prod => {
        const estado = prod.stock > 0 ? `<span style="color:#008000;">Disponible</span>` : `<span style="color:#CC0000;">AGOTADO</span>`;
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${prod.name}</strong> - Stock: ${prod.stock} uds.
            <br>
            <small>Estado: ${estado} | Precio: ${prod.price} Bs</small>
        `;
        listaAlmacen.appendChild(li);
    });
    document.getElementById('storage-modal').style.display = 'flex';
}
function abrirHistorialUsuarios() {
    toggleMenu();
    const listaUsuarios = document.getElementById('user-list');
    listaUsuarios.innerHTML = '';
    if (userHistory.length === 0) {
        listaUsuarios.innerHTML = '<li>No hay usuarios registrados aún.</li>';
    } else {
        userHistory.forEach(user => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${user.email}</strong><br><small>Hora de acceso: ${user.time}</small>`;
            listaUsuarios.appendChild(li);
        });
    }
    document.getElementById('user-history-modal').style.display = 'flex';
}
function abrirPedidos() {
    toggleMenu();
    document.getElementById('order-modal').style.display = 'flex';
    document.getElementById('success-animation').style.display = 'none';
}
function enviarPedido() {
    const nombre = document.getElementById('order-name').value;
    const supp = document.getElementById('order-supp').value;
    const day = document.getElementById('order-day').value; 
    if(nombre && supp && day) {
        const mensajeWsp = `Hola, soy ${nombre} (Usuario: ${currentUser}). Quisiera hacer un *Pedido Especial*:%0A- Producto: ${supp}%0A- Para el día: ${day}`;
        window.open(`https://wa.me/59176754322?text=${mensajeWsp}`, '_blank');
        const anim = document.getElementById('success-animation');
        anim.style.display = 'block';
        anim.style.animation = 'pulse 0.5s';
        setTimeout(() => {
            document.getElementById('order-name').value = '';
            document.getElementById('order-supp').value = '';
            document.getElementById('order-day').value = '';
            cerrarModales();
        }, 2000);
    } else {
        alert("Por favor complete el formulario.");
    }
}
function abrirPedidoAbastecimiento() {
    const select = document.getElementById('supplier-product');
    select.innerHTML = '';
    productos.forEach(prod => {
        const option = document.createElement('option');
        option.value = prod.id;
        option.textContent = `${prod.name} (Costo: ${prod.cost} Bs/u)`;
        select.appendChild(option);
    });
    document.getElementById('refill-order-modal').style.display = 'flex';
    document.getElementById('worker-modal').style.display = 'none'; 
    document.getElementById('refill-msg').textContent = '';
    document.getElementById('supplier-cost').value = '';
}
function procesarPedidoAbastecimiento() {
    const productId = parseInt(document.getElementById('supplier-product').value);
    const cantidad = parseInt(document.getElementById('supplier-qty').value);
    const costoTotal = parseFloat(document.getElementById('supplier-cost').value);
    const msg = document.getElementById('refill-msg');
    const prod = productos.find(p => p.id === productId);
    if (!prod || cantidad <= 0 || costoTotal <= 0 || isNaN(cantidad) || isNaN(costoTotal)) {
        msg.style.color = 'red';
        msg.textContent = "Verifique la cantidad y el costo total ingresados.";
        return;
    }
    prod.stock += cantidad; 
    saveData();
    msg.style.color = 'green';
    msg.textContent = `¡Abastecimiento exitoso! Se agregaron ${cantidad} unidades de ${prod.name}. Nuevo stock: ${prod.stock}.`;
    
    renderizarProductos();
    setTimeout(() => {
        cerrarModales();
        abrirTrabajadores();
    }, 2000);
}
function cerrarModales() {
    document.getElementById('worker-modal').style.display = 'none';
    document.getElementById('order-modal').style.display = 'none';
    document.getElementById('rating-modal').style.display = 'none';
    document.getElementById('info-modal').style.display = 'none';
    document.getElementById('user-history-modal').style.display = 'none';
    document.getElementById('storage-modal').style.display = 'none';
    document.getElementById('refill-order-modal').style.display = 'none';
}
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        cerrarModales();
    }
}