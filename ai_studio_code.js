// Base Configuration
const UNIT_PRICE = 79.99;
const WHATSAPP_PHONE = "923001234567"; // Replace with your WhatsApp number

// DOM Elements
const modal = document.getElementById("checkoutModal");
const buyBtns = document.querySelectorAll(".buy-trigger");
const closeBtn = document.querySelector(".close-modal");
const checkoutForm = document.getElementById("checkoutForm");
const qtyInput = document.getElementById("qty");
const totalPriceEl = document.getElementById("totalPrice");

// State
let quantity = 1;

// 1. Modal Logic
buyBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // Prevent background scroll
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// 2. Quantity & Price Logic
function adjustQty(amount) {
    quantity += amount;
    if (quantity < 1) quantity = 1;
    
    qtyInput.value = quantity;
    updateTotal();
}

function updateTotal() {
    const total = (quantity * UNIT_PRICE).toFixed(2);
    totalPriceEl.textContent = `$${total}`;
}

// 3. Form Submission & WhatsApp Redirect
checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Collect Data
    const size = document.getElementById("shoeSize").value;
    const color = document.getElementById("shoeColor").value;
    const name = document.getElementById("fullName").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const zip = document.getElementById("zip").value;
    const phone = document.getElementById("phone").value;
    const total = (quantity * UNIT_PRICE).toFixed(2);

    // Validation (Basic)
    if(!size || !color) {
        alert("Please select a Size and Color.");
        return;
    }

    // Construct Message
    const message = `*New Order - UrbanStride X1*%0a%0a` +
                    `*Order Details:*%0a` +
                    `Size: ${size}%0a` +
                    `Color: ${color}%0a` +
                    `Quantity: ${quantity}%0a` +
                    `*Total Price: $${total} (COD)*%0a%0a` +
                    `*Customer Info:*%0a` +
                    `Name: ${name}%0a` +
                    `Phone: ${phone}%0a` +
                    `Address: ${address}, ${city} - ${zip}`;

    // Show Confirmation
    if(confirm(`Order Total: $${total}\nProceed to order via WhatsApp?`)) {
        const whatsappURL = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;
        window.open(whatsappURL, '_blank');
        
        // Reset Form
        checkoutForm.reset();
        quantity = 1;
        updateTotal();
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Initial Calc
updateTotal();