document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartCountSpan = document.getElementById('cart-count');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // وظيفة لتحديث عرض سلة التسوق
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = ''; // مسح المحتوى الحالي
        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutBtn.style.display = 'none';
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutBtn.style.display = 'block';
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                itemCount += item.quantity;

                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="item-info">
                        <span class="item-name">${item.name}</span>
                        <p class="item-details">${item.price} جنيه × ${item.quantity}</p>
                    </div>
                    <div class="item-quantity-controls">
                        <button class="decrease-quantity" data-id="${item.id}">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="increase-quantity" data-id="${item.id}">+</button>
                    </div>
                    <div class="item-price">${itemTotal.toLocaleString()} جنيه</div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
            });
        }
        cartTotalPrice.textContent = total.toLocaleString();
        cartCountSpan.textContent = itemCount;
        localStorage.setItem('cart', JSON.stringify(cart)); // حفظ السلة في التخزين المحلي
    }

    // إضافة منتج إلى السلة
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const id = parseInt(productCard.dataset.id);
            const name = productCard.dataset.name;
            const price = parseFloat(productCard.dataset.price);

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }
            updateCartDisplay();
        });
    });

    // زيادة/تقليل كمية المنتج في السلة
    cartItemsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('increase-quantity')) {
            const id = parseInt(event.target.dataset.id);
            const item = cart.find(i => i.id === id);
            if (item) {
                item.quantity++;
                updateCartDisplay();
            }
        } else if (event.target.classList.contains('decrease-quantity')) {
            const id = parseInt(event.target.dataset.id);
            const item = cart.find(i => i.id === id);
            if (item) {
                item.quantity--;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== id); // إزالة المنتج إذا أصبحت الكمية صفر
                }
                updateCartDisplay();
            }
        }
    });

    // عند تحميل الصفحة، عرض السلة المحفوظة
    updateCartDisplay();

    // وظيفة زر إتمام الشراء (يمكنك تخصيصها)
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('تم إتمام عملية الشراء بنجاح! سيتم التواصل معكم.');
            // يمكنك هنا إرسال بيانات السلة إلى سيرفر أو مسح السلة
            cart = []; // مسح السلة بعد الشراء
            updateCartDisplay();
        } else {
            alert('سلة التسوق فارغة.');
        }
    });
});