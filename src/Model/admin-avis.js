let allAvis = [];

    document.addEventListener('DOMContentLoaded', fetchAllAvis);

    async function fetchAllAvis() {
      try {
        const response = await fetch('http://localhost:3000/avis/admin/tous', {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        allAvis = await response.json();
        renderAvis(allAvis);
      } catch (error) {
        console.error("Erreur chargement avis admin:", error);
      }
    }

    function renderAvis(data) {
      const container = document.getElementById('admin-avis-list');
      if (data.length === 0) {
        container.innerHTML = "<div class='alert alert-info text-center'>Aucun avis trouvé.</div>";
        return;
      }

      container.innerHTML = data.map(avis => `
        <div class="review-card status-${avis.status}">
          <div class="d-flex justify-content-between">
            <h5>${avis.user?.name || 'Client Anonyme'} <small class="text-muted">(${avis.user?.email})</small></h5>
            <span class="badge badge-status ${getStatusClass(avis.status)}">${avis.status}</span>
          </div>
          <div class="star-rating">${'⭐'.repeat(avis.rating)}</div>
          <p class="mt-2">"${avis.comment}"</p>
          <small class="text-muted">Le ${new Date(avis.createdAt).toLocaleString()}</small>
          
          <div class="actions-btn">
            ${avis.status !== 'APPROVED' ? `<button class="btn-approve" onclick="updateStatut(${avis.id}, 'APPROVED')"><i class="fa fa-check"></i> Approuver</button>` : ''}
            ${avis.status !== 'REJECTED' ? `<button class="btn-reject" onclick="updateStatut(${avis.id}, 'REJECTED')"><i class="fa fa-times"></i> Rejeter</button>` : ''}
            <button class="btn-delete" onclick="supprimerAvis(${avis.id})"><i class="fa fa-trash"></i> Supprimer</button>
          </div>
        </div>
      `).join('');
    }

    async function updateStatut(id, nouveauStatut) {
      try {
        const response = await fetch(`http://localhost:3000/avis/${id}/statut`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ statut: nouveauStatut })
        });
        if (response.ok) fetchAllAvis();
      } catch (error) {
        alert("Erreur lors de la mise à jour");
      }
    }

    async function supprimerAvis(id) {
      if (!confirm("Supprimer définitivement cet avis ?")) return;
      try {
        await fetch(`http://localhost:3000/avis/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        fetchAllAvis();
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }

    function filterAvis(status) {
      const filtered = allAvis.filter(a => a.status === status);
      renderAvis(filtered);
    }

    function getStatusClass(status) {
      if (status === 'PENDING') return 'badge-warning';
      if (status === 'APPROVED') return 'badge-success';
      return 'badge-danger';
    }