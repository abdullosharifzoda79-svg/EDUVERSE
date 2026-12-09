
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    document.querySelector(".menu")?.classList.remove("menu-open");

    if (pageId === "courses") renderCourses();
    if (pageId === "teachers") renderTeachers();
    if (pageId === "categories") renderCategories();
    if (pageId === "profile") {
        renderProfile();
        renderFavorites();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function toggleMenu() {
    document.querySelector(".menu")?.classList.toggle("menu-open");
}

document.addEventListener("DOMContentLoaded", function() {
    renderHomeCourses();
    renderCourses();
    renderCategories();
    renderTeachers();
    renderProfile();
});
