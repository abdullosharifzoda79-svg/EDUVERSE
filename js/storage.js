
function getData(key, defaultValue = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
    } catch {
        return defaultValue;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFavorites() {
    return getData("eduverse_favorites", []);
}

function toggleFavorite(id) {
    let favorites = getFavorites();

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveData("eduverse_favorites", favorites);
    renderCourses();
    renderHomeCourses();
    renderFavorites();
}
