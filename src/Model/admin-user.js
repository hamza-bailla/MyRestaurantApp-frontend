 const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        // Si pas d'utilisateur dans le stockage, on le renvoie vers le login
        window.location.href = "login.html"; 
    }
    console.log(user);





document.addEventListener('DOMContentLoaded', fetchUsers);

    async function fetchUsers() {
  try {
    const response = await fetch('http://localhost:3000/users', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });

    if (!response.ok) {
        
        console.error("Erreur serveur :", response.status, response.statusText);
        const errorData = await response.json();
        console.log("Détails :", errorData);
        return;
    }

    const users = await response.json();
    console.log("Utilisateurs reçus :", users); 
    renderUsers(users);
  } catch (error) {
    console.error("Impossible de contacter le serveur :", error);
  }
}

    function renderUsers(users) {
  const container = document.getElementById('users-list');
  container.innerHTML = users.map(user => `
    <tr>
      <td>${user.name || 'N/A'}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>
        <span class="role-badge role-${user.role}">${user.role}</span>
      </td>
      <td>
        ${user.role === 'CLIENT' ? 
          `<button class="action-btn" onclick="promoteToDelivery(${user.id})">Rendre Livreur</button> 
           <button class="action-btn" onclick="promoteToEmployee(${user.id})">Rendre Employé</button>` : 
          `<span class="text-muted small">Aucune action</span>`
        }
      </td>
    </tr>
  `).join('');
}
    async function promoteToDelivery(userId) {
 
  const vehicule = prompt("Type de véhicule (Moto, Vélo, Voiture) ?", "Moto");
  
  if (!vehicule) return; 

  if (!confirm("Voulez-vous vraiment nommer cet utilisateur comme Livreur ?")) return;

  try {
    
    const response = await fetch(`http://localhost:3000/users/${userId}/promouvoir-livreur`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      
      body: JSON.stringify({ vehicule: vehicule }) 
    });

    if (response.ok) {
      alert("L'utilisateur est désormais Livreur avec son profil activé !");
      fetchUsers(); 
    } else {
      alert("Erreur lors de la promotion du livreur.");
    }
  } catch (error) {
    console.error("Erreur réseau:", error);
  }
}
    


    async function promoteToEmployee(userId) {
      if (!confirm("Voulez-vous vraiment nommer cet utilisateur comme Employee ?")) return;

      try {
        const response = await fetch(`http://localhost:3000/users/${userId}/role`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ role: 'EMPLOYEE' })
        });

        if (response.ok) {
          alert("L'utilisateur est désormais Employee !");
          fetchUsers(); 
        } else {
          alert("Erreur lors de la mise à jour.");
        }
      } catch (error) {
        console.error("Erreur réseau:", error);
      }
    }