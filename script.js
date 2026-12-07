const userList = document.getElementById("user-list");
const mobileUserList = document.getElementById("mobile-user-list");

const searchInput = document.getElementById("search-input");
const mobileSearchInput = document.getElementById("mobile-search-input");

const directoryLayout = document.getElementById("directory-layout");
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
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        allUsers = await response.json();

        displayUsers(allUsers);
    }
    catch (error) {
        userList.textContent = "Unable to load users. Please refresh and try again.";
        mobileUserList.textContent = "Unable to load users.";
    }
}


function createInfo(labelText, valueText) {
    const info = document.createElement("p");

    const label = document.createElement("span");
    label.textContent = labelText;

    const value = document.createElement("strong");
    value.textContent = valueText;

    info.appendChild(label);
    info.appendChild(value);

    return info;
}


function createUserCard(user) {
    const nameParts = user.name.split(" ");

    const initials = nameParts[0][0] +
        nameParts[nameParts.length - 1][0];

    const card = document.createElement("div");
    card.className = "user-card";


    const cardHeader = document.createElement("div");
    cardHeader.className = "card-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = initials.toUpperCase();

    const name = document.createElement("h2");
    name.textContent = user.name;

    cardHeader.appendChild(avatar);
    cardHeader.appendChild(name);

    const details = document.createElement("div");
    details.className = "user-info";

    const email = createInfo("Email", user.email);
    const phone = createInfo("Phone", user.phone);
    const city = createInfo("City", user.address.city);
    const company = createInfo("Company", user.company.name);

    details.appendChild(email);
    details.appendChild(phone);
    details.appendChild(city);
    details.appendChild(company);

    card.appendChild(cardHeader);
    card.appendChild(details);

    card.addEventListener("click", function() {
        showUserDetails(user);
    });

    return card;
}



function displayUsers(users) {
    userList.innerHTML = "";
    mobileUserList.innerHTML = "";

    if (users.length === 0) {
        userList.textContent = "No users found.";
        mobileUserList.textContent = "No users found.";
        return;
    }

    users.forEach(function(user) {
        const desktopCard = createUserCard(user);
        const mobileCard = createUserCard(user);

        userList.appendChild(desktopCard);
        mobileUserList.appendChild(mobileCard);
    });
}


function showUserDetails(user) {
    detailName.textContent = user.name;
    detailEmail.textContent = "Email: " + user.email;
    detailPhone.textContent = "Phone: " + user.phone;
    detailAddress.textContent = "City: " + user.address.city;
    detailCompany.textContent = "Company: " + user.company.name;

    directoryLayout.hidden = true;
    userDetails.hidden = false;
}

backButton.addEventListener("click", function() {
    userDetails.hidden = true;
    directoryLayout.hidden = false;
});


function searchUsers(value) {
    const searchValue = value.trim().toLowerCase();

    const filteredUsers = allUsers.filter(function(user) {
        return user.name.toLowerCase().includes(searchValue) ||
               user.address.city.toLowerCase().includes(searchValue);
    });

    displayUsers(filteredUsers);
}

searchInput.addEventListener("input", function() {
    mobileSearchInput.value = searchInput.value;

    searchUsers(searchInput.value);
});


mobileSearchInput.addEventListener("input", function() {
    searchInput.value = mobileSearchInput.value;

    searchUsers(mobileSearchInput.value);
});

fetchUsers();