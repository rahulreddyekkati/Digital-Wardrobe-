document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://localhost:8000/api';
    const authContainer = document.getElementById('auth-container');
    const wardrobeContainer = document.getElementById('wardrobe-container');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const uploadForm = document.getElementById('upload-form');
    const itemGallery = document.getElementById('item-gallery');
    const logoutBtn = document.getElementById('logout-btn');

    const showWardrobe = () => {
        authContainer.classList.add('hidden');
        wardrobeContainer.classList.remove('hidden');
        fetchItems();
    };

    const showAuth = () => {
        authContainer.classList.remove('hidden');
        wardrobeContainer.classList.add('hidden');
        localStorage.removeItem('token');
    };

    const fetchItems = async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const res = await fetch(`${API_URL}/items/`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const items = await res.json();
                itemGallery.innerHTML = '';
                items.forEach(item => {
                    const img = document.createElement('img');
                    img.src = `http://localhost:8000${item.image_url}`;
                    itemGallery.appendChild(img);
                });
            } else {
                showAuth();
            }
        } catch (error) {
            console.error('Error fetching items:', error);
        }
    };

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        try {
            const res = await fetch(`${API_URL}/auth/login/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('token', data.access);
                showWardrobe();
            } else {
                alert('Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
        }
    });

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        try {
            const res = await fetch(`${API_URL}/auth/register/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name: 'User Name' })
            });
            if (res.status === 201) {
                alert('Registration successful! Please log in.');
            } else {
                alert('Registration failed');
            }
        } catch (error) {
            console.error('Registration error:', error);
        }
    });

    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const imageInput = document.getElementById('image-input');
        if (imageInput.files.length === 0) return;

        const formData = new FormData();
        formData.append('image', imageInput.files[0]);

        try {
            const res = await fetch(`${API_URL}/items/`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            if (res.ok) {
                fetchItems();
            } else {
                alert('Upload failed');
            }
        } catch (error) {
            console.error('Upload error:', error);
        }
    });

    logoutBtn.addEventListener('click', showAuth);

    // Check for token on load
    if (localStorage.getItem('token')) {
        showWardrobe();
    }
});
