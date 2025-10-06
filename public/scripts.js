const API_URL = 'http://localhost:3005';

function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.tab')[0].classList.add('active');
    document.querySelectorAll('.tab')[1].classList.remove('active');
    hideAlert();
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.tab')[0].classList.remove('active');
    document.querySelectorAll('.tab')[1].classList.add('active');
    hideAlert();
}

function showAlert(message, type, data = null) {
    const alert = document.getElementById('alert');
    alert.className = `alert ${type}`;
    alert.innerHTML = message;
    
    if (data) {
        alert.innerHTML += `<div class="response-data">${JSON.stringify(data, null, 2)}</div>`;
    }
    
    alert.style.display = 'block';
}

function hideAlert() {
    document.getElementById('alert').style.display = 'none';
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nomuser = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;

    try {
        const response = await fetch(`${API_URL}/api/users/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nomuser, password })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('✅ ' + data.mensaje, 'success', data);
        } else {
            showAlert('❌ ' + data.mensaje, 'error', data);
        }
    } catch (error) {
        showAlert('❌ Error de conexión con el servidor', 'error');
    }
});

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nomuser = document.getElementById('registerUser').value;
    const password = document.getElementById('registerPass').value;

    try {
        const response = await fetch(`${API_URL}/api/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nomuser, password })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('✅ ' + data.mensaje, 'success', data);
            document.getElementById('registerForm').reset();
        } else {
            showAlert('❌ ' + data.mensaje, 'error', data);
        }
    } catch (error) {
        showAlert('❌ Error de conexión con el servidor', 'error');
    }
});