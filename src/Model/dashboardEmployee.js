
// Sécurité du Dashboard
const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        // Si pas d'utilisateur dans le stockage, on renvoie vers le login
        window.location.href = "login.html"; 
    }
console.log(user);


document.addEventListener('DOMContentLoaded', fetchLivreurQueue);

    async function fetchLivreurQueue() {
      try {
        
        const response = await fetch('http://localhost:3000/livreurs/disponibles', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const livreurs = await response.json();
        renderQueue(livreurs);
      } catch (error) {
        console.error("Erreur:", error);
        document.getElementById('livreur-queue-body').innerHTML = `<tr><td colspan="5" class="text-center text-danger">Erreur de connexion au serveur.</td></tr>`;
      }
    }

    function renderQueue(livreurs) {
      const tbody = document.getElementById('livreur-queue-body');
      
      if (livreurs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center">Aucun livreur disponible pour le moment.</td></tr>`;
        return;
      }

      tbody.innerHTML = livreurs.map((l, index) => {
        const isNext = index === 0;
        const initial = l.user.name.charAt(0).toUpperCase();
        const time = new Date(l.disponibleDepuis).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        return `
          <tr>
            <td>
              <span class="badge-fifo ${isNext ? 'next-label' : ''}">
                ${isNext ? 'PROCHAIN' : '#' + (index + 1)}
              </span>
            </td>
            <td>
              <div class="d-flex align-items-center">
                <div class="avatar-circle">${initial}</div>
                <div>
                  <div class="font-weight-bold">${l.user.name}</div>
                  <small class="text-muted">${l.user.phone}</small>
                </div>
              </div>
            </td>
            <td>
              <i class="fa ${getVehicleIcon(l.vehiculeType)} text-muted"></i> ${l.vehiculeType}
            </td>
            <td>${time}</td>
            <td class="text-center">
              <button class="btn-assign" onclick="assignerAutomatiquement(${l.id})" ${!isNext ? 'style="opacity: 0.5"' : ''}>
                Affecter Commande
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function getVehicleIcon(type) {
      const t = type.toLowerCase();
      if (t.includes('moto')) return 'fa-motorcycle';
      if (t.includes('vélo') || t.includes('velo')) return 'fa-bicycle';
      return 'fa-car';
    }

    async function assignerAutomatiquement(livreurId) {
      
      const orderId = prompt("Veuillez saisir l'ID de la commande à assigner :");
      if (!orderId) return;

      try {
        const response = await fetch(`http://localhost:3000/orders/${orderId}/assigner`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ livreurId: livreurId })
        });

        if (response.ok) {
          alert("Commande assignée avec succès !");
          fetchLivreurQueue(); 
        } else {
          alert("Erreur lors de l'assignation.");
        }
      } catch (error) {
        console.error("Erreur assignation:", error);
      }
    }


        const currentEmployee = JSON.parse(localStorage.getItem('currentUser'));

        async function assignerAutomatiquement(livreurId) {
        const orderId = prompt("Veuillez saisir l'ID de la commande à assigner :");
        if (!orderId) return;

       
        const currentEmployee = JSON.parse(localStorage.getItem('currentUser'));

        try {
            const response = await fetch(`http://localhost:3000/orders/${orderId}/assigner`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ 
                    livreurId: livreurId, 
                    employeeId: currentEmployee ? currentEmployee.id : null 
                })
            });

            if (response.ok) {
                alert("Commande assignée avec succès !");
                fetchLivreurQueue(); 
            } else {
                const errorData = await response.json();
                alert("Erreur: " + (errorData.message || "L'assignation a échoué"));
            }
        } catch (error) {
            console.error("Erreur assignation:", error);
            alert("Erreur de connexion au serveur");
        }
}