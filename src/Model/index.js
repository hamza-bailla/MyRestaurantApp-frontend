const storedUser = JSON.parse(localStorage.getItem('currentUser'));
const token = localStorage.getItem('access_token');

if (!storedUser || !token) {
    window.location.href = "login.html";
}