const userList = document.getElementById("user-list");
const searchInput = document.getElementById("search-input");
const usersSection = document.querySelector(".users-section");
const searchSection = document.querySelector(".search-section");

const userDetails = document.getElementById("user-details");
const backButton = document.getElementById("back-button");

const detailName = document.getElementById("detail-name");
const detailEmail = document.getElementById("detail-email");
const detailPhone = document.getElementById("detail-phone");

const detailAddress = document.getElementById("detail-address");
const detailCompany = document.getElementById("detail-company");

let allUsers = [];

async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        allUsers = await response.json();
        displayUsers(allUsers);
    }   
    catch (error) {
        userList.textContent = "Unable to load users. Please refresh and try again.";
    }
}

function displayUsers(users) {
    userList.innerHTML = "";
   
    if (users.length === 0) {
        userList.textContent = "No users found.";
        return;
    }

    users.forEach(function(user) {
        const nameParts = user.name.split(" ");
        const initials = nameParts[0][0] + nameParts[nameParts.length - 1][0];

        const card = document.createElement("div");
        card.className = "user-card";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = initials.toUpperCase();

        const details = document.createElement("div");
        details.className = "user-details";

        const name = document.createElement("h2");
        name.textContent = user.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + user.email;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + user.phone;

        const city = document.createElement("p");
        city.textContent = "City: " + user.address.city;

        const company = document.createElement("p");
        company.textContent = "Company: " + user.company.name;

        details.appendChild(name);
        details.appendChild(email);
        details.appendChild(phone);
        details.appendChild(city);
        details.appendChild(company);

        card.appendChild(avatar);
        card.appendChild(details);
        card.addEventListener("click", function() {
           showUserDetails(user);
});

        userList.appendChild(card);
    });
}

function showUserDetails(user) {
    detailName.textContent = user.name;
    detailEmail.textContent = "Email: " + user.email;
    detailPhone.textContent = "Phone: " + user.phone;
    detailAddress.textContent = "City: " + user.address.city;
    detailCompany.textContent = "Company: " + user.company.name;

   

    usersSection.hidden = true;
    searchSection.hidden = true;
    userDetails.hidden = false;
}

backButton.addEventListener("click", function() {
    userDetails.hidden = true;
    usersSection.hidden = false;
    searchSection.hidden = false;
});

    searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.trim().toLowerCase();

    const filteredUsers = allUsers.filter(function(user) {
        return user.name.toLowerCase().includes(searchValue);
    });

    displayUsers(filteredUsers);
});
fetchUsers();
    