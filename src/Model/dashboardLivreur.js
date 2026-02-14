
let isAvailable = false;
    let activeOrderId = null;
    const user = JSON.parse(localStorage.getItem('currentUser'));

    document.addEventListener('DOMContentLoaded', () => {
        if (!user || user.role !== 'DELIVERY') window.location.href = 'login.html';
        document.getElementById('livreur-name').innerText = user.name;
        verifierCommandeActive();
        setInterval(verifierCommandeActive, 10000);
    });

    async function toggleService() {
        isAvailable = !isAvailable;
        try {
            const res = await fetch(`http://localhost:3000/livreurs/statut/${user.id}`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ estDisponible: isAvailable })
            });
            if (res.ok) updateStatusUI();
        } catch (e) { alert("Erreur de connexion"); }
    }

    function updateStatusUI() {
        const btn = document.getElementById('btn-toggle-service');
        const dot = document.getElementById('status-dot');
        const txt = document.getElementById('status-text');
        if (isAvailable) {
            btn.innerText = "Arrêter mon service";
            btn.className = "btn btn-danger btn-status w-100";
            dot.className = "status-indicator online";
            txt.innerText = "EN SERVICE";
        } else {
            btn.innerText = "Prendre mon service";
            btn.className = "btn btn-warning btn-status w-100";
            dot.className = "status-indicator offline";
            txt.innerText = "HORS-SERVICE";
        }
    }

    async function verifierCommandeActive() {
        try {
            // Utilise bien /livreurs/livreur/active/
            const res = await fetch(`http://localhost:3000/livreurs/livreur/active/${user.id}`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            });
            
            if (res.ok) {
                const order = await res.json();
                if (order && order.id) {
                    afficherCommande(order);
                } else {
                    cacherCommande();
                }
            } else {
                cacherCommande();
            }
        } catch (e) { console.log("Recherche commande..."); }
    }

    async function finaliserLivraison() {
        if (!confirm("Confirmer la fin de la livraison ?")) return;
        try {
            // Route corrigée pour correspondre à LivreurController : @Patch(':id/completer')
            const res = await fetch(`http://localhost:3000/livreurs/${activeOrderId}/completer`, {
                method: 'PATCH',
                headers: { 
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json' 
                }
            });

            if (res.ok) {
                alert("Excellent travail !");
                isAvailable = true; // On redevient disponible
                updateStatusUI();
                cacherCommande();
            } else {
                alert("Erreur lors de la validation");
            }
        } catch (e) { console.error("Erreur:", e); }
    }

    function afficherCommande(order) {
        activeOrderId = order.id;
        document.getElementById('waiting-msg').style.display = 'none';
        document.getElementById('order-card').style.display = 'block';
        document.getElementById('order-id').innerText = order.id;
        document.getElementById('client-name').innerText = order.user.name;
        document.getElementById('client-phone').innerText = order.user.phone;
        document.getElementById('client-address').innerText = order.user.address || "À emporter";
        
        const itemsHtml = order.items.map(it => `
            <div class="d-flex justify-content-between small">
                <span>${it.quantity}x ${it.product.name}</span>
                <span>${it.price} DH</span>
            </div>
        `).join('');
        document.getElementById('order-items').innerHTML = itemsHtml;
    }

    function cacherCommande() {
        activeOrderId = null;
        document.getElementById('waiting-msg').style.display = 'block';
        document.getElementById('order-card').style.display = 'none';
    }

    function logout() {
        localStorage.clear();
        window.location.href = 'login.html';
    }