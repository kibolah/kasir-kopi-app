const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('error-message');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const email = document.getElementById('email').value.toLowerCase();
    const pin = document.getElementById('pin').value;

    // Masuk ke dalam folder masing-masing
    if (email === 'owner@gmail.com' && pin === '8888') {
        window.location.href = 'owner/owner.html'; 
    } 
    else if (email === 'management@gmail.com' && pin === '5555') {
        window.location.href = 'management/management.html'; 
    } 
    else if (email === 'kasir@kopi.com' && pin === '1111') {
        window.location.href = 'kasir/kasir.html'; 
    } 
    else {
        errorMessage.style.display = 'block'; 
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
});