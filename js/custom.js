


function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    var displayYearElement = document.querySelector("#displayYear");
    
    
    if (displayYearElement) {
        displayYearElement.innerHTML = currentYear;
    }
}

getYear();



$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const globalBadge = document.querySelector('.cart_badge');

    function updateBadgeOnLoad() {
        const globalBadge = document.querySelector('.cart_badge'); // On le cherche ici
        if (!globalBadge) return; // Si le badge n'existe pas sur cette page, on s'arrête

        let cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
        let total = cart.reduce((sum, item) => sum + item.quantity, 0);
        globalBadge.innerText = total;
    }
    updateBadgeOnLoad();

    // 2. Gestion de chaque produit
    document.querySelectorAll('.box').forEach(product => {
        const btnMinus = product.querySelector('.minus');
        const btnPlus = product.querySelector('.plus');
        const qtyValue = product.querySelector('.qty-value');
        const btnAddToCart = product.querySelector('.options a');

        // Bouton Plus
        btnPlus?.addEventListener('click', (e) => {
            e.preventDefault();
            qtyValue.innerText = parseInt(qtyValue.innerText) + 1;
        });

        // Bouton Moins
        btnMinus?.addEventListener('click', (e) => {
            e.preventDefault();
            let val = parseInt(qtyValue.innerText);
            if (val > 1) qtyValue.innerText = val - 1;
        });

        // Action AJOUTER AU PANIER
        btnAddToCart?.addEventListener('click', function(e) {
            e.preventDefault();

            const productId = product.getAttribute('data-id');
            if (!productId) {
                        console.error("Erreur : Impossible de trouver l'ID du produit sur l'élément HTML.");
                        return;
                }
            // Récupération des infos du produit
            const productName = product.querySelector('h5').innerText;
            const productPrice = parseFloat(product.querySelector('h6').innerText.replace('$', '').trim());
            const selectedQty = parseInt(qtyValue.innerText);
            

            // Structure du produit
            const newProduct = {
                id: productId,
                name: productName,
                price: productPrice,
                quantity: selectedQty
            };

            // Récupérer le panier actuel du localStorage
            let cart = JSON.parse(localStorage.getItem('feane_cart')) || [];

            // Vérifier si le produit existe déjà
            const existingIndex = cart.findIndex(item => item.name === productName);
            if (existingIndex > -1) {
                cart[existingIndex].quantity += selectedQty;
            } else {
                cart.push(newProduct);
            }

            // Sauvegarder dans le localStorage
            localStorage.setItem('feane_cart', JSON.stringify(cart));

            // Mise à jour visuelle du badge
            updateBadgeOnLoad();

            // Animation du badge
            globalBadge.style.transform = "scale(1.4)";
            setTimeout(() => globalBadge.style.transform = "scale(1)", 200);

            // Reset de la quantité locale
            qtyValue.innerText = "1";
            
            console.log("Panier à jour :", cart);
        });
    });
});
