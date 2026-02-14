const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) window.location.href = "login.html";

    document.addEventListener('DOMContentLoaded', fetchMyReviews);

    
    async function submitReview() {
      const comment = document.getElementById('comment').value;
      const rating = document.getElementById('rating').value;

      if (!comment) return alert("Veuillez écrire un commentaire.");

      try {
       
        const response = await fetch('http://localhost:3000/avis', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            userId: user.id,
            comment: comment,
            rating: parseInt(rating)
          })
        });

        if (response.ok) {
          alert("Merci ! Votre avis est en cours de modération.");
          document.getElementById('comment').value = '';
          fetchMyReviews(); 
        }
      } catch (error) {
        console.error("Erreur:", error);
      }
    }

    
    async function fetchMyReviews() {
      try {
        
        const response = await fetch(`http://localhost:3000/avis/utilisateur/${user.id}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const avis = await response.json();
        renderReviews(avis);
      } catch (error) {
        console.error("Erreur chargement avis:", error);
      }
    }

    function renderReviews(listeAvis) {
      const container = document.getElementById('my-reviews-list');
      if (listeAvis.length === 0) {
        container.innerHTML = "<p class='text-center'>Vous n'avez pas encore laissé d'avis.</p>";
        return;
      }

      container.innerHTML = listeAvis.map(a => `
        <div class="border-bottom pb-3 mb-3">
          <div class="d-flex justify-content-between align-items-center">
            <span class="star-rating">${'⭐'.repeat(a.rating)}</span>
            <span class="status-badge status-${a.status}">${a.status === 'PENDING' ? 'EN ATTENTE' : a.status}</span>
          </div>
          <p class="mt-2 mb-1">${a.comment}</p>
          <small class="text-muted">Posté le ${new Date(a.createdAt).toLocaleDateString()}</small>
        </div>
      `).join('');
    }
  