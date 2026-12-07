const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search-input");
const cuisineFilter = document.getElementById("cuisine-filter");
const favoritesButton = document.getElementById("favorites-button");
const recipesHeading = document.getElementById("recipes-heading");
const searchSection = document.querySelector(".search-section");
const recipesSection = document.querySelector(".recipes-section");

const recipeDetails = document.getElementById("recipe-details");
const backButton = document.getElementById("back-button");
const detailFavoriteButton = document.getElementById("detail-favorite-button");

const detailName = document.getElementById("detail-name");
const detailImage = document.getElementById("detail-image");
const detailCuisine = document.getElementById("detail-cuisine");
const detailPrepTime = document.getElementById("detail-prep-time");
const detailTime = document.getElementById("detail-time");
const detailDifficulty = document.getElementById("detail-difficulty");
const detailServings = document.getElementById("detail-servings");
const detailCalories = document.getElementById("detail-calories");
const detailRating = document.getElementById("detail-rating");

const detailIngredients = document.getElementById("detail-ingredients");
const detailInstructions = document.getElementById("detail-instructions");

let allRecipes = [];

let favoriteRecipes =
    JSON.parse(localStorage.getItem("favoriteRecipes")) || [];

let showFavorites = false;
let selectedRecipe = null;

async function fetchRecipes() {
    try {
        const response = await fetch("https://dummyjson.com/recipes?limit=0");

        if (!response.ok) {
            throw new Error("Failed to fetch recipes");
        }

        const data = await response.json();

        allRecipes = data.recipes;

        displayCuisines();
        filterRecipes();
    }
    catch (error) {
        recipeList.textContent = "Unable to load recipes. Please try again.";
        console.log(error);
    }
}


function displayCuisines() {
    const cuisines = [];

    allRecipes.forEach(function(recipe) {
        if (!cuisines.includes(recipe.cuisine)) {
            cuisines.push(recipe.cuisine);
        }
    });

    cuisines.forEach(function(cuisine) {
        const option = document.createElement("option");

        option.value = cuisine;
        option.textContent = cuisine;

        cuisineFilter.appendChild(option);
    });
}

function displayRecipes(recipes) {
    recipeList.innerHTML = "";

    if (recipes.length === 0) {
        if (showFavorites) {
            recipeList.textContent = "You have not saved any favourite recipes yet.";
        } else {
            recipeList.textContent = "No recipes found. Try another search.";
        }

        return;
    }

    recipes.forEach(function(recipe) {

        const card = document.createElement("div");
        card.className = "recipe-card";

        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = recipe.name;

        const details = document.createElement("div");
        details.className = "recipe-info";

        const name = document.createElement("h3");
        name.textContent = recipe.name;

        const cuisine = document.createElement("p");
        cuisine.textContent = "Cuisine: " + recipe.cuisine;

        const difficulty = document.createElement("p");
        difficulty.textContent = "Difficulty: " + recipe.difficulty;

        const cookingTime = document.createElement("p");
        cookingTime.textContent =
            "Cooking Time: " + recipe.cookTimeMinutes + " minutes";

        const favoriteButton = document.createElement("button");
        favoriteButton.className = "favorite-button";
        favoriteButton.type = "button";

        if (favoriteRecipes.includes(recipe.id)) {
            favoriteButton.textContent = "♥ Remove Favourite";
        } else {
            favoriteButton.textContent = "♡ Add Favourite";
        }

        details.appendChild(name);
        details.appendChild(cuisine);
        details.appendChild(difficulty);
        details.appendChild(cookingTime);
        details.appendChild(favoriteButton);

        card.appendChild(image);
        card.appendChild(details);

        card.addEventListener("click", function() {
            showRecipeDetails(recipe);
        });

        favoriteButton.addEventListener("click", function(event) {
            event.stopPropagation();
            toggleFavorite(recipe.id);
        });

        recipeList.appendChild(card);
    });
}

function filterRecipes() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedCuisine = cuisineFilter.value;

    let filteredRecipes = allRecipes.filter(function(recipe) {

        const matchesName =
            recipe.name.toLowerCase().includes(searchValue);

        const matchesCuisine =
            selectedCuisine === "all" ||
            recipe.cuisine === selectedCuisine;

        return matchesName && matchesCuisine;
    });

    if (showFavorites) {
        filteredRecipes = filteredRecipes.filter(function(recipe) {
            return favoriteRecipes.includes(recipe.id);
        });
    }

    if (showFavorites) {
        recipesHeading.textContent = "Favourite Recipes";
    } else {
        recipesHeading.textContent = "Explore Recipes";
    }

    displayRecipes(filteredRecipes);
}

function toggleFavorite(recipeId) {

    if (favoriteRecipes.includes(recipeId)) {

        favoriteRecipes = favoriteRecipes.filter(function(id) {
            return id !== recipeId;
        });

    } else {

        favoriteRecipes.push(recipeId);

    }

    localStorage.setItem(
        "favoriteRecipes",
        JSON.stringify(favoriteRecipes)
    );

    filterRecipes();

    updateDetailFavoriteButton();
}

function updateDetailFavoriteButton() {

    if (selectedRecipe === null) {
        return;
    }

    if (favoriteRecipes.includes(selectedRecipe.id)) {
        detailFavoriteButton.textContent = "♥ Remove Favourite";
    } else {
        detailFavoriteButton.textContent = "♡ Add Favourite";
    }
}

function showRecipeDetails(recipe) {

    selectedRecipe = recipe;

    detailName.textContent = recipe.name;

    detailImage.src = recipe.image;
    detailImage.alt = recipe.name;

    detailCuisine.textContent = "Cuisine: " + recipe.cuisine;

    detailPrepTime.textContent =
        "Preparation Time: " + recipe.prepTimeMinutes + " minutes";

    detailTime.textContent =
        "Cooking Time: " + recipe.cookTimeMinutes + " minutes";

    detailDifficulty.textContent =
        "Difficulty: " + recipe.difficulty;

    detailServings.textContent =
        "Servings: " + recipe.servings;

    detailCalories.textContent =
        "Calories per serving: " + recipe.caloriesPerServing;

    detailRating.textContent =
        "Rating: " + recipe.rating + " (" + recipe.reviewCount + " reviews)";



    detailIngredients.innerHTML = "";
    detailInstructions.innerHTML = "";

    recipe.ingredients.forEach(function(ingredient) {

        const item = document.createElement("li");
        item.textContent = ingredient;

        detailIngredients.appendChild(item);
    });

    recipe.instructions.forEach(function(instruction) {

        const item = document.createElement("li");
        item.textContent = instruction;

        detailInstructions.appendChild(item);
    });

    updateDetailFavoriteButton();

    searchSection.hidden = true;
    recipesSection.hidden = true;
    recipeDetails.hidden = false;
}

backButton.addEventListener("click", function() {

    recipeDetails.hidden = true;

    searchSection.hidden = false;
    recipesSection.hidden = false;

    selectedRecipe = null;
});

detailFavoriteButton.addEventListener("click", function() {

    if (selectedRecipe !== null) {
        toggleFavorite(selectedRecipe.id);
    }

});

searchInput.addEventListener("input", function() {
    filterRecipes();
});


cuisineFilter.addEventListener("change", function() {
    filterRecipes();
});

favoritesButton.addEventListener("click", function() {

    showFavorites = !showFavorites;

    if (showFavorites) {
        favoritesButton.textContent = "Show All Recipes";
    } else {
        favoritesButton.textContent = "Show Favourites";
    }

    filterRecipes();
});

fetchRecipes();
