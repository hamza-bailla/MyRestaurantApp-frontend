document.addEventListener('DOMContentLoaded', async () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const tbody = document.getElementById('orders-tbody');

    if (!user || !user.id) {
        window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/orders/user/${user.id}`);
        const orders = await response.json();

        if (!orders || orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">Aucune commande trouvée.</td></tr>';
            return;
        }

        tbody.innerHTML = ''; 

        orders.forEach(order => {
            const date = new Date(order.createdAt).toLocaleDateString('fr-FR', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            const itemsHtml = order.items.map(item => 
                `<div class="small">${item.product.name} <span class="text-muted">x${item.quantity}</span></div>`
            ).join('');

            const statusClass = getStatusClass(order.status);

            
            const row = `
                <tr>
                    <td><strong>#${order.id}</strong></td>
                    <td>${date}</td>
                    <td>${itemsHtml}</td>
                    <td><strong>${order.total.toFixed(2)} DH</strong></td>
                    <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger" 
                                onclick='downloadTicket(${JSON.stringify(order)})'>
                            <i class="fa fa-file-pdf-o"></i> PDF
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error("Erreur de chargement:", error);
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Erreur serveur.</td></tr>';
    }
});

function getStatusClass(status) {
    switch (status) {
        case 'PENDING': return 'status-pending';
        case 'ASSIGNED': return 'status-cooking'; 
        case 'COMPLETED': return 'status-delivered';
        case 'CANCELLED': return 'status-cancelled';
        default: return 'status-pending';
    }
}


window.downloadTicket = function(order) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const user = JSON.parse(localStorage.getItem('currentUser'));

   
    doc.setFontSize(22);
    doc.setTextColor(255, 190, 51);
    doc.text("MYRESTAURANT", 105, 20, { align: "center" });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Reçu de commande client", 105, 28, { align: "center" });
    doc.line(20, 35, 190, 35);
    
    doc.setFontSize(11);
    doc.setTextColor(34, 34, 34);
    doc.text(`Client: ${user.name || 'Client Feane'}`, 20, 45);
    doc.text(`Commande N°: #${order.id}`, 20, 52);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleString('fr-FR')}`, 190, 52, { align: "right" });

    let calculSommeSousTotaux = 0;

    const tableBody = order.items.map(item => {
        const prixUnitaireReel = item.price / item.quantity; 
        const sousTotalDeLaLigne = item.price; 
        calculSommeSousTotaux += sousTotalDeLaLigne;

        return [
            item.product ? item.product.name : "Produit",
            `${prixUnitaireReel.toFixed(2)} DH`, 
            item.quantity,                        
            `${sousTotalDeLaLigne.toFixed(2)} DH` 
        ];
    });

   
    doc.autoTable({
        startY: 60,
        head: [['Produit', 'Prix Unit.', 'Quantité', 'Sous-total']],
        body: tableBody,
        theme: 'striped',
        headStyles: { fillColor: [34, 34, 34] }
    });

   
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`TOTAL RÉGLÉ : ${calculSommeSousTotaux.toFixed(2)} DH`, 190, finalY, { align: "right" });

    doc.save(`Ticket_Feane_Order_${order.id}.pdf`);
};