
/* =====================================================
   CHRISTILDA LUXEHAIR STUDIO
   COMPLETE WEBSITE JAVASCRIPT
   Products | Pricing | Currency | Cart | WhatsApp
   Appointments | Mobile Navigation
===================================================== */


/* =====================================================
   1. BUSINESS CONFIGURATION
===================================================== */

const WHATSAPP_NUMBER = "23231051744";
const SALON_NAME = "CHRISTILDA LUXEHAIR STUDIO";

const CART_STORAGE_KEY = "luxeShoppingCart";
const CURRENCY_STORAGE_KEY = "christildaPreferredCurrency";

const DEFAULT_CURRENCY = "USD";

const CURRENCIES = {
    USD: {
        code: "USD",
        locale: "en-US"
    },
    SLE: {
        code: "SLE",
        locale: "en-SL"
    }
};


/* =====================================================
   2. HAIR LENGTHS
===================================================== */

const HAIR_LENGTHS = [
    10, 12, 14, 16, 18, 20,
    22, 24, 26, 28, 30
];


/* =====================================================
   3. PRODUCT PRICING
   SAMPLE PRICES — UPDATE BEFORE LAUNCH
===================================================== */

const HAIR_PRICING = {

    hair001: {
        USD: {
            10: 55, 12: 60, 14: 65, 16: 70,
            18: 75, 20: 80, 22: 85, 24: 90,
            26: 95, 28: 100, 30: 105
        },
        SLE: {
            10: 1250, 12: 1350, 14: 1450, 16: 1550,
            18: 1650, 20: 1750, 22: 1850, 24: 1950,
            26: 2050, 28: 2150, 30: 2250
        }
    },

    hair002: {
        USD: {
            10: 60, 12: 65, 14: 70, 16: 75,
            18: 80, 20: 85, 22: 90, 24: 95,
            26: 100, 28: 105, 30: 110
        },
        SLE: {
            10: 1350, 12: 1450, 14: 1550, 16: 1650,
            18: 1750, 20: 1850, 22: 1950, 24: 2050,
            26: 2150, 28: 2250, 30: 2350
        }
    },

    hair003: {
        USD: {
            10: 50, 12: 55, 14: 60, 16: 65,
            18: 70, 20: 75, 22: 80, 24: 85,
            26: 90, 28: 95, 30: 100
        },
        SLE: {
            10: 1150, 12: 1250, 14: 1350, 16: 1450,
            18: 1550, 20: 1650, 22: 1750, 24: 1850,
            26: 1950, 28: 2050, 30: 2150
        }
    }

};


/* =====================================================
   4. PRICE HELPERS
===================================================== */

function getHairPrice(productId, length, currency = DEFAULT_CURRENCY) {

    const productPricing = HAIR_PRICING[productId];

    if (!productPricing || !productPricing[currency]) {
        return null;
    }

    return productPricing[currency][Number(length)] ?? null;

}


function formatHairPrice(amount, currency = DEFAULT_CURRENCY) {

    const selectedCurrency = CURRENCIES[currency]
        ? currency
        : DEFAULT_CURRENCY;

    return new Intl.NumberFormat(
        CURRENCIES[selectedCurrency].locale,
        {
            style: "currency",
            currency: CURRENCIES[selectedCurrency].code,
            maximumFractionDigits: 2
        }
    ).format(amount);

}


/* =====================================================
   5. PHONE VALIDATION
===================================================== */

function isValidPhoneNumber(phone) {

    const cleanedPhone = String(phone).replace(/\D/g, "");

    return /^\d{10,15}$/.test(cleanedPhone);

}


/* =====================================================
   6. WHATSAPP HELPER
===================================================== */

function openWhatsApp(message) {

    const number = WHATSAPP_NUMBER.replace(/\D/g, "");

    if (!/^\d{10,15}$/.test(number)) {

        alert("The salon WhatsApp number is not configured correctly.");
        return;

    }

    const whatsappURL =
        `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


/* =====================================================
   7. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


function closeMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", "navLinks");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    document.addEventListener("click", event => {

        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {
            closeMobileMenu();
        }

    });

}


/* =====================================================
   8. FOOTER YEAR
===================================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =====================================================
   9. SHOPPING CART DATA
===================================================== */

let shoppingCart = [];


function saveCart() {

    try {

        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(shoppingCart)
        );

    } catch (error) {

        console.error("Unable to save shopping cart:", error);

    }

}


function loadCart() {

    try {

        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        const parsedCart = savedCart ? JSON.parse(savedCart) : [];

        if (!Array.isArray(parsedCart)) {

            shoppingCart = [];
            return;

        }

        shoppingCart = parsedCart.map(item => {

            if (
                !item ||
                typeof item.id !== "string" ||
                typeof item.name !== "string"
            ) {
                return null;
            }

            const length = Number(item.length);

            const quantity = Math.min(
                99,
                Math.floor(Number(item.quantity))
            );

            const currency = CURRENCIES[item.currency]
                ? item.currency
                : DEFAULT_CURRENCY;

            if (
                !HAIR_LENGTHS.includes(length) ||
                !Number.isFinite(quantity) ||
                quantity < 1 ||
                !HAIR_PRICING[item.id]
            ) {
                return null;
            }

            const price = getHairPrice(
                item.id,
                length,
                currency
            );

            if (!Number.isFinite(price) || price <= 0) {
                return null;
            }

            return {
                ...item,
                price,
                currency,
                length,
                quantity
            };

        }).filter(Boolean);

        saveCart();

    } catch (error) {

        shoppingCart = [];

        console.error("Unable to load shopping cart:", error);

    }

}


/* =====================================================
   10. CART ELEMENTS
===================================================== */

const cartToggle = document.getElementById("cartToggle");
const cartCount = document.getElementById("cartCount");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const closeCartButton = document.getElementById("closeCart");

const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutBtn");


/* =====================================================
   11. OPEN AND CLOSE CART
===================================================== */

function openCart() {

    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.classList.add("cart-open");

    if (cartToggle) {
        cartToggle.setAttribute("aria-expanded", "true");
    }

    cartDrawer.setAttribute("aria-hidden", "false");
    cartOverlay.setAttribute("aria-hidden", "false");

}


function closeCart() {

    if (!cartDrawer || !cartOverlay) return;

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.classList.remove("cart-open");

    if (cartToggle) {
        cartToggle.setAttribute("aria-expanded", "false");
    }

    cartDrawer.setAttribute("aria-hidden", "true");
    cartOverlay.setAttribute("aria-hidden", "true");

}


if (cartToggle) {

    cartToggle.setAttribute("aria-expanded", "false");
    cartToggle.setAttribute("aria-controls", "cartDrawer");

    cartToggle.addEventListener("click", openCart);

}


if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
}


if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
}


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCart();
    }

});


/* =====================================================
   12. CART COUNT
===================================================== */

function updateCartCount() {

    if (!cartCount) return;

    const totalQuantity = shoppingCart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

}


/* =====================================================
   13. RENDER SHOPPING CART
===================================================== */

function renderCart() {

    if (!cartItemsContainer || !cartTotalElement) {
        updateCartCount();
        return;
    }

    cartItemsContainer.innerHTML = "";

    if (shoppingCart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your shopping bag is currently empty.</p>
                <p>Explore our curly hair collection.</p>
            </div>
        `;

        cartTotalElement.textContent =
            formatHairPrice(0, DEFAULT_CURRENCY);

        if (checkoutButton) {
            checkoutButton.disabled = true;
        }

        updateCartCount();

        return;

    }

    const currencyTotals = {};

    shoppingCart.forEach((item, index) => {

        const itemCurrency = CURRENCIES[item.currency]
            ? item.currency
            : DEFAULT_CURRENCY;

        const itemTotal = item.price * item.quantity;

        currencyTotals[itemCurrency] =
            (currencyTotals[itemCurrency] || 0) + itemTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        const itemDetails = document.createElement("div");
        itemDetails.className = "cart-item-details";

        const itemName = document.createElement("h4");
        itemName.textContent = item.name;

        const itemInfo = document.createElement("p");
        itemInfo.textContent =
            `${item.length} inches | ${item.colour}`;

        const itemPrice = document.createElement("p");
        itemPrice.textContent =
            `Unit Price: ${formatHairPrice(item.price, itemCurrency)}`;

        const itemSubtotal = document.createElement("p");
        itemSubtotal.textContent =
            `Subtotal: ${formatHairPrice(itemTotal, itemCurrency)}`;

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.textContent = "−";
        decreaseButton.setAttribute("aria-label", "Decrease quantity");

        decreaseButton.addEventListener("click", () => {
            updateQuantity(index, -1);
        });

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.textContent = "+";
        increaseButton.setAttribute("aria-label", "Increase quantity");

        increaseButton.addEventListener("click", () => {
            updateQuantity(index, 1);
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.className = "remove-item";

        removeButton.addEventListener("click", () => {
            removeCartItem(index);
        });

        controls.append(
            decreaseButton,
            quantityText,
            increaseButton,
            removeButton
        );

        itemDetails.append(
            itemName,
            itemInfo,
            itemPrice,
            itemSubtotal,
            controls
        );

        cartItem.appendChild(itemDetails);
        cartItemsContainer.appendChild(cartItem);

    });

    const totalLines = Object.entries(currencyTotals).map(
        ([currency, total]) =>
            `${currency} Total: ${formatHairPrice(total, currency)}`
    );

    cartTotalElement.textContent = totalLines.join(" | ");

    if (checkoutButton) {
        checkoutButton.disabled = false;
    }

    updateCartCount();

}


/* =====================================================
   14. UPDATE CART QUANTITY
===================================================== */

function updateQuantity(index, change) {

    if (!shoppingCart[index]) return;

    const newQuantity =
        shoppingCart[index].quantity + change;

    if (newQuantity <= 0) {

        shoppingCart.splice(index, 1);

    } else {

        shoppingCart[index].quantity =
            Math.min(99, newQuantity);

    }

    saveCart();
    renderCart();

}


/* =====================================================
   15. REMOVE CART ITEM
===================================================== */

function removeCartItem(index) {

    if (!shoppingCart[index]) return;

    shoppingCart.splice(index, 1);

    saveCart();
    renderCart();

}


/* =====================================================
   16. CURRENCY SELECTION
===================================================== */

const currencySelector =
    document.getElementById("currencySelector");


function getSelectedCurrency() {

    if (
        currencySelector &&
        CURRENCIES[currencySelector.value]
    ) {
        return currencySelector.value;
    }

    return DEFAULT_CURRENCY;

}


function updateAllProductPrices() {

    document.querySelectorAll(
        ".product-card, .product-item, .product"
    ).forEach(card => {

        updateProductPrice(card);

    });

}


function restoreCurrencyPreference() {

    if (!currencySelector) return;

    let savedCurrency = DEFAULT_CURRENCY;

    try {

        const storedCurrency =
            localStorage.getItem(CURRENCY_STORAGE_KEY);

        if (CURRENCIES[storedCurrency]) {
            savedCurrency = storedCurrency;
        }

    } catch (error) {

        console.warn("Unable to restore currency preference.");

    }

    currencySelector.value = savedCurrency;

}


function updateCurrencyPreference() {

    if (!currencySelector) return;

    const selectedCurrency = getSelectedCurrency();

    try {

        localStorage.setItem(
            CURRENCY_STORAGE_KEY,
            selectedCurrency
        );

    } catch (error) {

        console.warn("Unable to save currency preference.");

    }

    updateAllProductPrices();
    renderCart();

}


if (currencySelector) {

    restoreCurrencyPreference();

    currencySelector.addEventListener(
        "change",
        updateCurrencyPreference
    );

}


/* =====================================================
   17. PRODUCT PRICE DISPLAY
===================================================== */

function updateProductPrice(productCard) {

    if (!productCard) return;

    const productId =
        productCard.dataset.productId ||
        productCard.dataset.id ||
        productCard.id;

    const lengthSelect =
        productCard.querySelector(".product-length");

    const priceElement =
        productCard.querySelector(".product-price") ||
        productCard.querySelector(".price");

    if (!productId || !lengthSelect || !priceElement) {
        return;
    }

    const selectedLength = Number(lengthSelect.value);

    const currency = getSelectedCurrency();

    const price = getHairPrice(
        productId,
        selectedLength,
        currency
    );

    if (price !== null) {

        priceElement.textContent =
            formatHairPrice(price, currency);

    }

}


/* =====================================================
   18. PRODUCT LENGTH EVENTS
===================================================== */

document.querySelectorAll(".product-length").forEach(select => {

    select.addEventListener("change", () => {

        const productCard = select.closest(
            ".product-card, .product-item, .product"
        );

        updateProductPrice(productCard);

    });

});


/* =====================================================
   19. ADD PRODUCT TO CART
===================================================== */

function addToCart(button) {

    if (!button) return;

    const productCard = button.closest(
        ".product-card, .product-item, .product"
    );

    if (!productCard) {

        alert(
            "Unable to identify the product card. Please check the product HTML."
        );

        console.error(
            "Add to Cart: No matching product card found."
        );

        return;

    }

    const productId =
        button.dataset.productId ||
        button.dataset.id ||
        productCard.dataset.productId ||
        productCard.dataset.id ||
        productCard.id;

    if (!productId || !HAIR_PRICING[productId]) {

        alert(
            "This product does not have a valid product ID or price configuration."
        );

        console.error("Invalid product ID:", productId);

        return;

    }

    const nameElement =
        productCard.querySelector(".product-name") ||
        productCard.querySelector("h3") ||
        productCard.querySelector("h2");

    const productName = nameElement
        ? nameElement.textContent.trim()
        : "Curly Hair Product";

    const lengthSelect =
        productCard.querySelector(".product-length");

    const colourSelect =
        productCard.querySelector(".product-colour");

    if (!lengthSelect || !colourSelect) {

        alert(
            "Please make sure the hair length and colour selectors are available."
        );

        console.error(
            "Missing .product-length or .product-colour in:",
            productCard
        );

        return;

    }

    const selectedLength = Number(lengthSelect.value);
    const selectedColour = colourSelect.value;

    if (!HAIR_LENGTHS.includes(selectedLength)) {

        alert("Please select a valid hair length.");

        lengthSelect.focus();

        return;

    }

    if (!selectedColour) {

        alert("Please select a hair colour.");

        colourSelect.focus();

        return;

    }

    const currency = getSelectedCurrency();

    const price = getHairPrice(
        productId,
        selectedLength,
        currency
    );

    if (price === null || !Number.isFinite(price)) {

        alert(
            "The price for this product and selected length is unavailable."
        );

        return;

    }

    const existingItem = shoppingCart.find(item =>

        item.id === productId &&
        item.length === selectedLength &&
        item.colour === selectedColour &&
        item.currency === currency

    );

    if (existingItem) {

        if (existingItem.quantity >= 99) {

            alert("You can add a maximum of 99 units of this product.");

            return;

        }

        existingItem.quantity++;

    } else {

        shoppingCart.push({

            id: productId,
            name: productName,
            price: price,
            currency: currency,
            length: selectedLength,
            colour: selectedColour,
            quantity: 1

        });

    }

    saveCart();
    renderCart();
    openCart();

}


/* =====================================================
   20. ADD TO CART BUTTON EVENT
===================================================== */

document.addEventListener("click", event => {

    const target = event.target;

    if (!(target instanceof Element)) return;

    const addButton = target.closest(
        ".add-to-cart, [data-add-to-cart]"
    );

    if (!addButton) return;

    event.preventDefault();

    addToCart(addButton);

});


/* =====================================================
   21. WHATSAPP CART CHECKOUT
===================================================== */

function checkoutCart() {

    if (shoppingCart.length === 0) {

        alert("Your shopping cart is empty.");

        return;

    }

    let message =
        `Hello ${SALON_NAME}!\n\n` +
        `I would like to place an order:\n\n`;

    const currencyTotals = {};

    shoppingCart.forEach((item, index) => {

        const currency = CURRENCIES[item.currency]
            ? item.currency
            : DEFAULT_CURRENCY;

        const subtotal = item.price * item.quantity;

        currencyTotals[currency] =
            (currencyTotals[currency] || 0) + subtotal;

        message +=
            `${index + 1}. ${item.name}\n` +
            `Length: ${item.length} inches\n` +
            `Colour: ${item.colour}\n` +
            `Quantity: ${item.quantity}\n` +
            `Currency: ${currency}\n` +
            `Unit price: ${formatHairPrice(item.price, currency)}\n` +
            `Subtotal: ${formatHairPrice(subtotal, currency)}\n\n`;

    });

    message += "ORDER TOTALS:\n";

    Object.entries(currencyTotals).forEach(([currency, total]) => {

        message +=
            `${currency}: ${formatHairPrice(total, currency)}\n`;

    });

    message +=
        `\nPlease confirm availability and delivery details.\n\n` +
        `Thank you.`;

    openWhatsApp(message);

}


if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        checkoutCart
    );

}


/* =====================================================
   22. APPOINTMENT BOOKING
===================================================== */

const bookingForm = document.getElementById("bookingForm");

const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");

const service = document.getElementById("service");

const appointmentDate =
    document.getElementById("appointmentDate");

const appointmentTime =
    document.getElementById("appointmentTime");

const bookingMessage =
    document.getElementById("bookingMessage");

const bookingStatus =
    document.getElementById("bookingStatus");


if (appointmentDate) {

    const today = new Date();

    const localToday =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    appointmentDate.min = localToday;

}


if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = customerName?.value.trim() || "";
        const phone = customerPhone?.value.trim() || "";

        const selectedService = service?.value || "";
        const date = appointmentDate?.value || "";
        const time = appointmentTime?.value || "";

        if (!name || !phone || !selectedService || !date || !time) {

            alert("Please complete all required appointment fields.");

            return;

        }

        if (!isValidPhoneNumber(phone)) {

            alert("Please enter a valid phone number.");

            customerPhone?.focus();

            return;

        }

        const selectedDateTime = new Date(`${date}T${time}`);

        if (
            Number.isNaN(selectedDateTime.getTime()) ||
            selectedDateTime <= new Date()
        ) {

            alert("Please select a future appointment date and time.");

            return;

        }

        const additionalInfo =
            bookingMessage?.value.trim() || "None";

        const message =
            `Hello ${SALON_NAME}!\n\n` +
            `I would like to request a salon appointment.\n\n` +
            `Full Name: ${name}\n` +
            `Phone Number: ${phone}\n` +
            `Service: ${selectedService}\n` +
            `Preferred Date: ${date}\n` +
            `Preferred Time: ${time}\n` +
            `Additional Information: ${additionalInfo}\n\n` +
            `Please confirm if this appointment is available.\n\n` +
            `Thank you.`;

        openWhatsApp(message);

        if (bookingStatus) {

            bookingStatus.textContent =
                "Your appointment request is ready in WhatsApp. Please send the message to complete your request.";

        }

    });

}


/* =====================================================
   23. CONTACT WHATSAPP BUTTONS
===================================================== */

function contactSalon(event) {

    if (event) {
        event.preventDefault();
    }

    const message =
        `Hello ${SALON_NAME}! I would like to make an enquiry about your hair products and salon services.`;

    openWhatsApp(message);

}


const contactWhatsapp =
    document.getElementById("contactWhatsapp");

const floatingWhatsapp =
    document.getElementById("floatingWhatsapp");


if (contactWhatsapp) {

    contactWhatsapp.addEventListener(
        "click",
        contactSalon
    );

}


if (floatingWhatsapp) {

    floatingWhatsapp.addEventListener(
        "click",
        contactSalon
    );

}


/* =====================================================
   24. INITIALISE WEBSITE
===================================================== */

function initialiseWebsite() {

    loadCart();

    updateAllProductPrices();

    renderCart();

    closeMobileMenu();

}


initialiseWebsite();


/* =====================================================
   END OF CHRISTILDA LUXEHAIR STUDIO JAVASCRIPT
===================================================== */
