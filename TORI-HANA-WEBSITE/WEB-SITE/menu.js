// 📱 Menú hamburguesa
document.getElementById('menu-toggle').addEventListener('click', function() {
  document.getElementById('main-menu').classList.toggle('active');
});

// 🛒 Carrito
let totalPlatos = 0;
const contadorElement = document.getElementById('contador');

// Efecto visual al agregar
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', function() {
    const price = parseFloat(this.getAttribute('data-price'));
    totalPlatos++;
    contadorElement.textContent = totalPlatos;

    // Microinteracción: efecto de "agregado"
    this.classList.add('added');
    setTimeout(() => this.classList.remove('added'), 600);

    // Mini animación flotante (opcional)
    createFloatingText('+1', this);
  });
});

// Botones de promociones
document.querySelectorAll('.btn-small').forEach(button => {
  button.addEventListener('click', function() {
    totalPlatos++;
    contadorElement.textContent = totalPlatos;

    this.textContent = '✓ Agregado';
    this.style.backgroundColor = '#d4a5a5';
    this.style.color = 'white';
    setTimeout(() => {
      this.textContent = 'Agregar';
      this.style.backgroundColor = '';
      this.style.color = '';
    }, 1500);
  });
});

// Función para crear texto flotante "+1"
function createFloatingText(text, element) {
  const span = document.createElement('span');
  span.textContent = text;
  span.style.position = 'absolute';
  span.style.top = '0';
  span.style.left = '50%';
  span.style.transform = 'translateX(-50%)';
  span.style.color = '#d4a5a5';
  span.style.fontWeight = 'bold';
  span.style.fontSize = '1.2rem';
  span.style.pointerEvents = 'none';
  span.style.zIndex = '10';
  span.style.animation = 'floatUp 1s forwards';

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0% { opacity: 1; transform: translateX(-50%) translateY(0); }
      100% { opacity: 0; transform: translateX(-50%) translateY(-50px); }
    }
  `;
  document.head.appendChild(style);

  element.parentNode.appendChild(span);
  setTimeout(() => span.remove(), 1000);
}