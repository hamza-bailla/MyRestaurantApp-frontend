// // src/Model/signup.js

// const signupForm = document.getElementById("signupForm");
// const result = document.getElementById("result");

// const handleSignup = async (e) => {
//     e.preventDefault();

//     // Récupération des éléments
//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const phone = document.getElementById("phone").value.trim();
//     const address = document.getElementById("adresse").value.trim();
//     const password = document.getElementById("password").value;
//     const confirmPassword = document.getElementById("confirm_password").value;

//     // 1. Vérification locale des mots de passe
//     if (password !== confirmPassword) {
//         displayMessage("Les mots de passe ne correspondent pas !", "red");
//         return;
//     }

//     displayMessage("Création du compte...", "orange");

//     try {
//         const response = await fetch('http://localhost:3000/auth/register', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ 
//                 name, 
//                 email, 
//                 password, 
//                 phone,
//                 address,
//                 role: "CLIENT" // Optionnel, car le schéma le met par défaut
//             })
//         });

//         const data = await response.json();
        

//         if (response.ok) {
//             displayMessage("Inscription réussie ! Bienvenue chez Feane.", "green");
//             setTimeout(() => {
//                 window.location.href = "login.html";
//             }, 2000);
//         } else {
//             const msg = Array.isArray(data.message) ? data.message[0] : data.message;
//         displayMessage(msg || "Erreur lors de l'inscription", "red");
//         }
//     } catch (error) {
//         displayMessage("Serveur injoignable. Vérifiez votre connexion.", "red");
//     }
// };

// function displayMessage(text, color) {
//     result.textContent = text;
//     result.style.color = color;
// }

// if (signupForm) {
//     signupForm.addEventListener("submit", handleSignup);
// }


const signupForm = document.getElementById("signupForm");
const result = document.getElementById("result");

const handleSignup = async (e) => {
    e.preventDefault();

    // 1. Récupération des valeurs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("adresse").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;

    // 2. Vérification locale des mots de passe
    if (password !== confirmPassword) {
        displayMessage("Les mots de passe ne correspondent pas !", "red");
        return;
    }

    displayMessage("Création du compte...", "orange");

    try {
        const response = await fetch('http://localhost:3000/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                name, 
                email, 
                password, 
                phone,
                address,
                role: "CLIENT" 
            })
        });

        const data = await response.json();
        console.log("Réponse du serveur :", data); 

        if (response.ok) {
            displayMessage("Inscription réussie ! Bienvenue chez Feane.", "green");
            setTimeout(() => {
                window.location.href = "login.html";
            }, 2000);
        } else {
            
            const errorMsg = Array.isArray(data.message) ? data.message[0] : data.message;
            displayMessage(errorMsg || "Erreur lors de l'inscription", "red");
        }

    } catch (error) {
        console.error("Erreur attrapée :", error);
        displayMessage("Serveur injoignable. Vérifiez que le backend est lancé !", "red");
    }
};

function displayMessage(text, color) {
    if (result) {
        result.textContent = text;
        result.style.color = color;
    }
}

if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
}