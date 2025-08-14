// PRODUCT DATA (shared across all pages)
const PRODUCTS = [
    {
        name: "5G Smartphone",
        price: 18990,
        img: "image.png"
    },
    {
        name: "Bluetooth Earbuds",
        price: 1299,
        img: "image2.png"
    },
    {
        name: "Ultra-light Laptop",
        price: 44999,
        img: "image3.png"
    }
];

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('technestCart') || "[]");
    document.querySelectorAll("#cartCount").forEach(span => span.textContent = cart.length);
}

// === PRODUCTS PAGE: Render products & handle Add to Cart ===
if (document.getElementById("productGrid")) {
    const cart = JSON.parse(localStorage.getItem('technestCart') || "[]");
    updateCartCount();
    let grid = document.getElementById("productGrid");
    grid.innerHTML = PRODUCTS.map((p, idx) => `
        <div class="product-card">
            <img data-src="${p.img}" alt="${p.name}" class="lazy" />
            <h3>${p.name}</h3>
            <div class="price">₹${p.price.toLocaleString()}</div>
            <button data-id="${idx}">Add to Cart</button>
        </div>
    `).join('');
    // Lazy load images
    setTimeout(() => {
        let lazyImages = [].slice.call(document.querySelectorAll("img.lazy"));
        if ("IntersectionObserver" in window) {
            let obs = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        let img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove("lazy");
                        observer.unobserve(img);
                    }
                });
            });
            lazyImages.forEach(img => obs.observe(img));
        } else {
            lazyImages.forEach(img => { img.src = img.dataset.src; img.classList.remove("lazy"); });
        }
    }, 100);
    // Add to cart events
    grid.querySelectorAll("button[data-id]").forEach(btn => {
        btn.onclick = function() {
            let cartNow = JSON.parse(localStorage.getItem('technestCart') || "[]");
            cartNow.push(Number(btn.dataset.id));
            localStorage.setItem('technestCart', JSON.stringify(cartNow));
            updateCartCount();
        };
    });
}

// === CART PAGE: Render cart, remove, checkout ===
if (document.getElementById("cartItems")) {
    function renderCart() {
        let cart = JSON.parse(localStorage.getItem('technestCart') || "[]");
        updateCartCount();
        const items = document.getElementById('cartItems');
        const totalBox = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkout');
        if (!cart.length) {
            items.innerHTML = '<p>Your cart is empty.</p>';
            totalBox.textContent = '';
            checkoutBtn.style.display = 'none';
            return;
        }
        let total = 0;
        items.innerHTML = cart.map((itemIdx, idx) => {
            total += PRODUCTS[itemIdx].price;
            return `<div class="cart-item">
                <span>${PRODUCTS[itemIdx].name}</span>
                <span>₹${PRODUCTS[itemIdx].price.toLocaleString()}</span>
                <button onclick="removeFromCart(${idx})">Remove</button>
            </div>`;
        }).join('');
        totalBox.textContent = `Total: ₹${total.toLocaleString()}`;
        checkoutBtn.style.display = 'inline-block';
    }
    window.removeFromCart = function(idx) {
        let cart = JSON.parse(localStorage.getItem('technestCart') || "[]");
        cart.splice(idx, 1);
        localStorage.setItem('technestCart', JSON.stringify(cart));
        renderCart();
    }
    document.getElementById('checkout').onclick = function() {
        localStorage.setItem('technestCart', "[]");
        renderCart();
        document.getElementById('checkoutStatus').textContent = "Order placed! (Demo only)";
        setTimeout(() => document.getElementById('checkoutStatus').textContent = "", 2000);
    }
    renderCart();
}

updateCartCount();

// === CONTACT PAGE: Submission handler ===
if (document.getElementById('contactForm')) {
    document.getElementById('contactForm').onsubmit = function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
        let result = document.getElementById('formResult');
        if (name && email && message) {
            result.textContent = `Thank you, ${name}! We'll get back to you soon.`;
            this.reset();
        } else {
            result.textContent = "Please fill all fields correctly!";
        }
    }
}

// === Cross-browser compatibility check (silent log for devs) ===
document.addEventListener("DOMContentLoaded", function(){
    let ua = navigator.userAgent;
    let compatible = /(Chrome|Firefox|Safari|Edge|Opera|Mobile)/i.test(ua);
    console.log("Browser Compatibility Check:", compatible ? "Passed" : "May have issues");
});
