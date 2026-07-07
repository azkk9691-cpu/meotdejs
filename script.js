const userCardsContainer = document.getElementById('userCards');
const searchInput = document.getElementById('search');

let users = [];

fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(data => {
    users = data;
    displayUsers(users);
});

function displayUsers(users){
    userCardsContainer.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
        <h2>${user.name}</h2>
        <p>${user.email}</p>
        <p>${user.phone}</p>
        <p>${user.address.city}, ${user.address.street} </p>
        `;
        userCardsContainer.appendChild(card);
    });
}

// Search filter
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.address.city.toLowerCase().includes(query)
    );

    displayUsers(filteredUsers);
});