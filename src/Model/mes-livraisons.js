const user = JSON.parse(localStorage.getItem('currentUser'));

        document.addEventListener('DOMContentLoaded', () => {
            if (!user) window.location.href = 'login.html';
            document.getElementById('livreur-name').innerText = user.name;
            fetchHistory();
        });

        async function fetchHistory() {
            try {
                // Route NestJS à créer : @Get('history/:userId')
                const response = await fetch(`http://localhost:3000/livreurs/history/${user.id}`, {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                });

                const orders = await response.json();
                renderHistory(orders);
            } catch (error) {
                console.error("Erreur:", error);
                document.getElementById('history-list').innerHTML = `
                    <div class="alert alert-danger text-center">
                        Impossible de charger l'historique. Vérifiez votre connexion.
                    </div>`;
            }
        }

        function renderHistory(orders) {
            const container = document.getElementById('history-list');
            document.getElementById('total-count').innerText = `${orders.length} commande(s)`;

            if (orders.length === 0) {
                container.innerHTML = '<div class="text-center mt-5"><i class="fa fa-box-open fa-3x text-muted mb-3"></i><p>Aucune livraison effectuée pour le moment.</p></div>';
                return;
            }

            container.innerHTML = orders.map(order => {
                const date = new Date(order.updatedAt).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                });

                return `
                    <div class="card card-history">
                        <div class="card-body">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <h6 class="mb-0">Commande #${order.id}</h6>
                                    <small class="text-muted"><i class="fa fa-calendar-alt me-1"></i> ${date}</small>
                                </div>
                                <span class="status-badge bg-completed text-uppercase">Livré</span>
                            </div>
                            <hr class="my-2 text-secondary opacity-25">
                            <div class="row align-items-center">
                                <div class="col-7">
                                    <p class="mb-0 small text-muted text-uppercase">Client</p>
                                    <p class="mb-0 fw-bold">${order.user.name}</p>
                                    <p class="mb-0 small text-muted"><i class="fa fa-map-marker-alt"></i> ${order.user.address || 'Adresse non spécifiée'}</p>
                                </div>
                                <div class="col-5 text-end">
                                    <p class="mb-0 small text-muted text-uppercase">Revenu</p>
                                    <p class="price-tag mb-0">${order.totalPrice} €</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }