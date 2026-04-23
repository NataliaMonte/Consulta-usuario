let allUsers = [];
let currentPage = 1;
const usersPerPage = 3;

// Buscar usuários
async function fetchUsers() {
    const userList = document.getElementById('user-list');

    try {
        userList.innerHTML = '<li>Carregando...</li>';

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const users = await response.json();

        allUsers = users;
        displayPaginatedUsers();

    } catch (error) {
        console.error('Erro:', error);
        userList.innerHTML = '<li>Erro ao carregar usuários</li>';
    }
}

// Mostrar usuários com paginação
function displayPaginatedUsers() {
    const start = (currentPage - 1) * usersPerPage;
    const end = start + usersPerPage;

    const paginatedUsers = allUsers.slice(start, end);

    displayUsers(paginatedUsers);
    renderPagination();
}

// Mostrar lista de usuários
function displayUsers(users) {
    const userList = document.getElementById('user-list');
    userList.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.name;

        li.onclick = () => {
            showUserDetails(user);

            // destaque visual
            document.querySelectorAll('li').forEach(item => {
                item.style.fontWeight = 'normal';
            });

            li.style.fontWeight = 'bold';
        };

        userList.appendChild(li);
    });
}

// Mostrar detalhes do usuário
function showUserDetails(user) {
    const details = document.getElementById('user-details');

    details.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Telefone:</strong> ${user.phone}</p>
        <p><strong>Website:</strong> 
            <a href="http://${user.website}" target="_blank">${user.website}</a>
        </p>
        <p><strong>Endereço:</strong> ${user.address.street}, ${user.address.city}</p>
    `;
}

// Criar botões de paginação
function renderPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    const totalPages = Math.ceil(allUsers.length / usersPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;

        button.onclick = () => {
            currentPage = i;
            displayPaginatedUsers();
        };

        pagination.appendChild(button);
    }
}

// Iniciar aplicação
fetchUsers();