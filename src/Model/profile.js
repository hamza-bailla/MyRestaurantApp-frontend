
async function fetchProfile() {
    
    const storedUser = localStorage.getItem('currentUser');

    if (!storedUser) {
        console.warn("Aucun utilisateur connecté. Redirection...");
        window.location.href = "login.html";
        return;
    }

    
    const currentUser = JSON.parse(storedUser);
    const userEmail = currentUser.email; 

    try {
        const res = await fetch('http://localhost:3000/auth/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail })
        });

        const user = await res.json();
        
    
        document.getElementById('user-name').innerText = user.name;
        document.getElementById('user-email').innerText = user.email;
        document.getElementById('user-phone').innerText = user.phone || "Non renseigné";
        document.getElementById('user-role').innerText = user.role;
        
        
        const addrElem = document.getElementById('user-address');
        if(addrElem) addrElem.innerText = user.address || "Non renseignée";

    } catch (error) {
        console.error("Erreur lors de la récupération du profil :", error);
    }
}

const logoutBtn = document.getElementById("logoutbtn"); 
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        
        localStorage.removeItem('currentUser');
        window.location.href = "login.html";
    });
}

fetchProfile();


    document.addEventListener('DOMContentLoaded', () => {
        const user = JSON.parse(localStorage.getItem('currentUser'));

        if (!user) {
            window.location.href = "login.html";
            return;
        }

        
        document.getElementById('user-name').textContent = user.name || "N/A";
        document.getElementById('user-email').textContent = user.email;
        document.getElementById('user-role').textContent = user.role;

        
        if (user.role === 'ADMIN') {
            document.getElementById('admin-section').style.display = 'block';
            document.getElementById('user-image-box').style.display = 'none'; 
        }
        if (user.role === 'CLIENT') {
            document.getElementById('client-section').style.display = 'block';
            document.getElementById('user-image-box').style.display = 'none'; 
        }
         if (user.role === 'EMPLOYEE') {
            document.getElementById('employee-section').style.display = 'block';
            document.getElementById('user-image-box').style.display = 'none'; 
        }
        if (user.role === 'DELIVERY') {
            document.getElementById('delivery-section').style.display = 'block';
            document.getElementById('user-image-box').style.display = 'none'; 
        }


    });

    document.getElementById('logoutbtn').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        window.location.href = "index.html";
    });