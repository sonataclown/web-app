// Пути к изображениям ягод
const berryImages = {
    strawberry: 'images/strawberry.svg',
    blueberry: 'images/blueberry.svg',
    raspberry: 'images/raspberry.svg',
    cherry: 'images/cherry.svg',
    blackberry: 'images/blackberry.svg',
    cranberry: 'images/cranberry.svg',
    currant: 'images/currant.svg',
    lingonberry: 'images/lingonberry.svg'
};

// Данные о ягодах
const berries = [
    { id: 'strawberry', name: 'Клубника', image: 'strawberry', price: 250, description: 'Сочная и ароматная, с насыщенным сладким вкусом', bgColor: '#fce4ec' },
    { id: 'blueberry', name: 'Голубика', image: 'blueberry', price: 450, description: 'Нежная ягода с освежающим вкусом', bgColor: '#e8eaf6' },
    { id: 'raspberry', name: 'Малина', image: 'raspberry', price: 350, description: 'Королева летних ягод с изысканным вкусом', bgColor: '#fce4ec' },
    { id: 'cherry', name: 'Вишня', image: 'cherry', price: 300, description: 'Отлично подходит для выпечки и компотов', bgColor: '#fce4ec' },
    { id: 'blackberry', name: 'Ежевика', image: 'blackberry', price: 380, description: 'Крупная, ароматная ягода с изысканным вкусом', bgColor: '#ede7f6' },
    { id: 'cranberry', name: 'Клюква', image: 'cranberry', price: 280, description: 'Полезная ягода с кислым вкусом', bgColor: '#fce4ec' },
    { id: 'currant', name: 'Смородина', image: 'currant', price: 220, description: 'Богата витамином C и антиоксидантами', bgColor: '#f3e5f5' },
    { id: 'lingonberry', name: 'Брусника', image: 'lingonberry', price: 260, description: 'Лесная ягода с кисло-сладким вкусом', bgColor: '#fce4ec' }
];

let cart = [];

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderHomeGrid();
    renderCatalog();
    updateCart();
});

// Отрисовка главной страницы (первые 4 ягоды)
function renderHomeGrid() {
    const grid = document.getElementById('homeGrid');
    const homeBerries = berries.slice(0, 4);
    grid.innerHTML = homeBerries.map(berry => createBerryCard(berry)).join('');
}

// Создание карточки ягоды
function createBerryCard(berry) {
    return `
        <div class="berry-card">
            <div class="berry-image" style="background: ${berry.bgColor}" onclick="addToCart('${berry.id}', '${berry.name}', ${berry.price}, '${berry.image}', '${berry.bgColor}')">
                <img src="${berryImages[berry.image]}" alt="${berry.name}">
            </div>
            <div class="berry-info">
                <h3>${berry.name}</h3>
                <p>${berry.description}</p>
                <div class="berry-price">${berry.price} ₽/кг</div>
                <button class="btn-add-to-cart" onclick="addToCart('${berry.id}', '${berry.name}', ${berry.price}, '${berry.image}', '${berry.bgColor}')">В корзину</button>
            </div>
        </div>
    `;
}

// Навигация между страницами
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    document.getElementById(pageName).classList.add('active');
    window.scrollTo(0, 0);
    
    if (pageName === 'cart') {
        renderCart();
    }
    if (pageName === 'delivery') {
        updateOrderTotal();
    }
}

// Отрисовка каталога
function renderCatalog(berryList = berries) {
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = berryList.map(berry => createBerryCard(berry)).join('');
}

// Фильтр по цене
function applyFilter() {
    const priceFrom = parseInt(document.getElementById('priceFrom').value) || 0;
    const priceTo = parseInt(document.getElementById('priceTo').value) || Infinity;
    
    const filtered = berries.filter(berry => berry.price >= priceFrom && berry.price <= priceTo);
    renderCatalog(filtered);
}

// Добавление в корзину
function addToCart(id, name, price, image, bgColor) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, bgColor, quantity: 1 });
    }
    
    updateCart();
    showNotification(`${name} добавлена в корзину!`);
}

// Обновление счётчика корзины
function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Обновление суммы заказа на странице доставки
function updateOrderTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('orderTotal').textContent = total + ' ₽';
}

// Отрисовка корзины
function renderCart() {
    const container = document.getElementById('cartContainer');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
                <p style="color: #718096; font-size: 1.2rem;">Корзина пуста</p>
                <button class="btn" style="margin-top: 1rem;" onclick="showPage('catalog')">Перейти в каталог</button>
            </div>
        `;
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    container.innerHTML = `
        ${cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image" style="background: ${item.bgColor}">
                    <img src="${berryImages[item.image]}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <div class="cart-item-price">${item.price} ₽/кг</div>
                </div>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <div class="cart-item-price">${item.price * item.quantity} ₽</div>
                <button class="btn btn-secondary" style="padding: 0.5rem 1rem; background: #e53e3e;" onclick="removeFromCart('${item.id}')">Удалить</button>
            </div>
        `).join('')}
        
        <div class="cart-summary">
            <div class="summary-row">
                <span>Сумма заказа:</span>
                <span>${total} ₽</span>
            </div>
            <div class="summary-row total">
                <span>Итого к оплате:</span>
                <span>${total} ₽</span>
            </div>
            <button class="btn" style="width: 100%; margin-top: 1rem;" onclick="showPage('delivery')">ОФОРМИТЬ ЗАКАЗ</button>
        </div>
    `;
}

// Изменение количества
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCart();
            renderCart();
        }
    }
}

// Удаление из корзины
function removeFromCart(id) {
    const item = cart.find(item => item.id === id);
    cart = cart.filter(item => item.id !== id);
    updateCart();
    renderCart();
    showNotification(item ? `${item.name} удалён(а) из корзины` : 'Товар удалён из корзины');
}

// Оформление заказа
function submitOrder(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        showNotification('Корзина пуста!');
        return;
    }
    
    showNotification('Заказ успешно оформлен! Мы свяжемся с вами.');
    cart = [];
    updateCart();
    setTimeout(() => showPage('home'), 2000);
}

// Отправка сообщения с формы контактов
function submitContactForm(event) {
    event.preventDefault();
    showNotification('Сообщение отправлено! Мы ответим вам в ближайшее время.');
    event.target.reset();
}

// Уведомления
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Сортировка в каталоге
document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    const value = e.target.value;
    const sorted = [...berries];
    
    if (value === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (value === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (value === 'name') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    renderCatalog(sorted);
});