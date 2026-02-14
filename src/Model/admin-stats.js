// Sécurité du Dashboard
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        // Si pas d'utilisateur dans le stockage, on renvoie vers le login
        window.location.href = "login.html"; 
    }
    console.log(user);

    document.addEventListener('DOMContentLoaded', () => {
        // Vérification de l'accès Admin
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user || user.role !== 'ADMIN') {
            window.location.href = 'login.html';
            return;
        }

        loadDashboardStats();
    });

    async function loadDashboardStats() {
  try {
    const response = await fetch('http://localhost:3000/stats/global', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    const data = await response.json();

    // 1. Revenu
    document.getElementById('stat-revenue').innerText = `${data.totalRevenue.toFixed(2)} DH`;

    // 2. Graphique Évolution des Ventes (Line Chart)
    const ctxSales = document.getElementById('salesChart').getContext('2d');
    new Chart(ctxSales, {
      type: 'line',
      data: {
        labels: data.salesEvolution.map(s => new Date(s.createdAt).toLocaleDateString()),
        datasets: [{
          label: 'Ventes (DH)',
          data: data.salesEvolution.map(s => s.total),
          borderColor: '#007bff',
          backgroundColor: 'rgba(0, 123, 255, 0.1)',
          fill: true
        }]
      }
    });

    // 3. Graphique Top Produits (Pie/Doughnut Chart)
    const ctxProducts = document.getElementById('productsPieChart').getContext('2d');
    new Chart(ctxProducts, {
      type: 'doughnut',
      data: {
        labels: data.topProducts.map(p => p.name),
        datasets: [{
          data: data.topProducts.map(p => p.count),
          backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#2ecc71']
        }]
      }
    });

  } catch (error) {
    console.error("Erreur d'affichage des graphiques:", error);
  }
}