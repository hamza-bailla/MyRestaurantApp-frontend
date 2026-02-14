
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    
    const container = document.getElementById('cart-items-list');
    const summary = document.getElementById('cart-summary');
    const badge = document.getElementById('cart-count');
    const grandTotalElement = document.getElementById('grand-total');
    
    let total = 0;
    let itemCount = 0;

    
    if (cart.length === 0) {
        if (container) {
            container.innerHTML = `
                <div class="empty-msg">
                    <h4>Votre panier est vide</h4>
                    <a href="menu.html" class="btn btn-warning mt-3">Voir le menu</a>
                </div>`;
        }
        if (summary) summary.style.display = 'none';
        if (badge) badge.innerText = '0';
        return;
    }

   
    if (summary) summary.style.display = 'block';
    if (container) container.innerHTML = '';
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        itemCount += item.quantity;
        
        if (container) {
            container.innerHTML += `
                <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid #eee;">
                    <div class="item-info">
                        <h5 style="font-weight: bold; margin-bottom: 5px;">${item.name}</h5>
                        <p class="mb-0">Prix: ${item.price} DH | Quantité: ${item.quantity}</p>
                    </div>
                    <div class="item-price" style="text-align: right;">
                        <span class="font-weight-bold" style="font-size: 1.1rem;">${(item.price * item.quantity).toFixed(2)} DH</span>
                        <i class="fa fa-trash btn-remove ml-4" 
                           style="color: #ff0000; cursor: pointer;" 
                           onclick="removeItem(${index})"></i>
                    </div>
                </div>
            `;
        }
    });

    
    if (grandTotalElement) grandTotalElement.innerText = total.toFixed(2);
    if (badge) badge.innerText = itemCount;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    if (confirm("Retirer cet article ?")) {
        cart.splice(index, 1);
        localStorage.setItem('feane_cart', JSON.stringify(cart));
        loadCart(); 
    }
}


function clearCart() {
    if (confirm("Voulez-vous vraiment vider tout votre panier ?")) {
        localStorage.removeItem('feane_cart');
        loadCart();
    }
}

async function handleCheckout() {
    
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    const cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    
    if (!storedUser || !storedUser.id) {
        alert("Veuillez vous connecter pour passer commande.");
        window.location.href = "login.html";
        return;
    }

    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    
    const orderData = {
        userId: storedUser.id,
        total: parseFloat(document.getElementById('grand-total').innerText),
        items: cart.map(item => {
            if (!item.id) {
                console.error("Produit sans ID détecté :", item);
            }
            return {
                productId: Number(item.id), 
                quantity: item.quantity,
                price: item.price
            };
        })
    };

    try {
        const response = await fetch('http://localhost:3000/orders', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            alert(" Commande enregistrée avec succès !");
            localStorage.removeItem('feane_cart'); 
            window.location.href = 'my-orders.html'; 
        } else {
            const error = await response.json();
            alert(" Erreur : " + (error.message || "Impossible de valider la commande."));
        }
    } catch (err) {
        console.error("Erreur réseau :", err);
        alert("Impossible de contacter le serveur NestJS.");
    }
}


window.removeItem = removeItem;
window.clearCart = clearCart;
window.loadCart = loadCart;

document.addEventListener('DOMContentLoaded', () => {
    
    loadCart();
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});