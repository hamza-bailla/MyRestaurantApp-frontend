
    document.addEventListener('DOMContentLoaded', loadOrders);

    async function loadOrders() {
        try {
            const response = await fetch('http://localhost:3000/orders');
            const orders = await response.json();
            renderOrders(orders);
        } catch (error) {
            console.error("Erreur de chargement:", error);
            document.getElementById('orders-table-body').innerHTML = `<tr><td colspan="5" class="text-danger text-center">Erreur de connexion au serveur</td></tr>`;
        }
    }

    function renderOrders(orders) {
        const tableBody = document.getElementById('orders-table-body');
        tableBody.innerHTML = orders.map(order => `
            <tr>
                <td class="fw-bold">#${order.id}</td>
                <td>${new Date(order.createdAt).toLocaleString('fr-FR')}</td>
                <td>${order.details || 'Menu Dégustation'}</td>
                <td class="fw-bold">${parseFloat(order.total).toFixed(2)} DH</td>
                <td>
                    <select class="form-select status-select status-${order.status}" 
                            onchange="updateOrderStatus(${order.id}, this.value, this)">
                        <option value="PENDING" ${order.status === 'PENDING' ? 'selected' : ''}>PENDING</option>
                        <option value="COMPLETED" ${order.status === 'COMPLETED' ? 'selected' : ''}>COMPLETED</option>
                        <option value="CANCELLED" ${order.status === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
                    </select>
                </td>
            </tr>
        `).join('');
    }

 
    async function updateOrderStatus(orderId, newStatus, selectElement) {
        try {
            const response = await fetch(`http://localhost:3000/orders/${orderId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
               
                selectElement.className = `form-select status-select status-${newStatus}`;
                console.log(`Commande #${orderId} mise à jour avec succès.`);
            } else {
                alert("Erreur lors de la mise à jour sur le serveur.");
            }
        } catch (error) {
            alert("Erreur réseau.");
        }
    }
