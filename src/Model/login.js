const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitbtn");


const handleLogin = async (e) => {
    e.preventDefault(); 


    const mailValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

   
    if (!mailValue || !passwordValue) {
        displayMessage("Veuillez remplir tous les champs !", "red");
        return;
    }

   
    displayMessage("Vérification en cours...", "orange");

    try {
        
        const response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({ 
                email: mailValue, 
                password: passwordValue 
            })
        });

        const data = await response.json();

        
        if (response.ok) {
            console.log("Données reçues du serveur :", data); 

            displayMessage("Connexion réussie ! Redirection...", "green");

           
            localStorage.setItem('currentUser', JSON.stringify(data.user || { email: mailValue }));

            
            const token = data.access_token || data.token; 
            
            if (token) {
                localStorage.setItem('access_token', token);
                console.log("Token enregistré avec succès !");
            } else {
                console.error("ALERTE : Le serveur n'a pas envoyé de token !");
            }

       
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } else {
            const errorMsg = data.message || "Email ou mot de passe incorrect.";
            displayMessage(errorMsg, "red");
        }

    } catch (error) {
        console.error("Erreur Fetch:", error);
        displayMessage("Impossible de contacter le serveur. Vérifiez qu'il est lancé !", "red");
    }
};

function displayMessage(text, color) {
    if (result) {
        result.textContent = text;
        result.style.color = color;
    }
}

if (submitBtn) {
    submitBtn.addEventListener("click", handleLogin);
}

document.addEventListener('DOMContentLoaded', async function() {
    try {
        const response = await fetch('http://localhost:3000/avis/public');
        const listeAvis = await response.json();
        const carousel = $('#avis-carousel');

        if (listeAvis.length > 0) {
            let itemsHtml = "";

            listeAvis.forEach(a => {
                itemsHtml += `
                <div class="item">
                  <div class="box">
                    <div class="detail-box">
                      <div class="star-rating mb-2" style="color: #ffbe33;">
                        ${'⭐'.repeat(a.rating)}
                      </div>
                      <p>"${a.comment}"</p>
                      <h6>${a.user?.name || 'Client Satisfait'}</h6>
                      <p>Client</p>
                    </div>
                    <div class="img-box">
                      <img src="images/client-placeholder.png" alt="" class="box-img">
                    </div>
                  </div>
                </div>`;
            });

            // 1. On injecte le contenu
            carousel.html(itemsHtml);

            // 2. On initialise Owl Carousel avec les paramètres de Feane
            carousel.owlCarousel({
                loop: true,
                margin: 0,
                dots: false,
                nav: true,
                navText: [
                    '<i class="fa fa-angle-left" aria-hidden="true"></i>',
                    '<i class="fa fa-angle-right" aria-hidden="true"></i>'
                ],
                autoplay: true,
                autoplayHoverPause: true,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 } // Affiche 2 avis côte à côte sur tablette/PC
                }
            });
        } else {
            $('#avis-carousel').html("<p class='text-center w-100'>Soyez le premier à laisser un avis !</p>");
        }
    } catch (error) {
        console.error("Erreur chargement carrousel:", error);
    }
});