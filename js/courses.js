
function createCourseCard(course) {
    const favorites = getFavorites();
    const isFavorite = favorites.includes(course.id);

    return `
        <article class="course-card">
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}"
                     onerror="this.src='https://placehold.co/600x350?text=EDUVERSE'">
                <span class="course-category">${course.category}</span>
                <button class="favorite-btn ${isFavorite ? 'selected' : ''}"
                    onclick="toggleFavorite(${course.id})">
                    ${isFavorite ? '♥' : '♡'}
                </button>
            </div>

            <div class="course-info">
                <div class="course-rating">⭐ ${course.rating}
                    <span>(${course.students} учеников)</span>
                </div>

                <h3>${course.title}</h3>
                <p>👨‍🏫 ${course.teacher}</p>
                <p>🕒 ${course.duration} · ${course.level}</p>

                <div class="course-bottom">
                    <div class="prices">
                        <strong>$${course.price}</strong>
                        <del>$${course.oldPrice}</del>
                    </div>

                    <button class="small-btn"
                        onclick="openCourse(${course.id})">
                        Подробнее →
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderCourses() {
    const container = document.getElementById("allCourses");
    if (!container) return;

    const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
    const category = document.getElementById("categoryFilter")?.value || "all";

    const filtered = courses.filter(course => {
        const matchesSearch =
            course.title.toLowerCase().includes(search) ||
            course.teacher.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || course.category === category;

        return matchesSearch && matchesCategory;
    });

    container.innerHTML = filtered.length
        ? filtered.map(createCourseCard).join("")
        : "<p>Курсы не найдены. Попробуй другой запрос.</p>";
}

function renderHomeCourses() {
    const container = document.getElementById("homeCourses");
    if (!container) return;

    container.innerHTML = courses
        .slice(0, 3)
        .map(createCourseCard).join("");
}

function renderFavorites() {
    const container = document.getElementById("favoriteCourses");
    if (!container) return;

    const favorites = getFavorites();
    const selected = courses.filter(course => favorites.includes(course.id));

    container.innerHTML = selected.length
        ? selected.map(createCourseCard).join("")
        : "<p>Пока нет избранных курсов ❤️</p>";
}

function openCourse(id) {
    const course = courses.find(item => item.id === id);
    if (!course) return;

    document.getElementById("courseDetailContent").innerHTML = `
        <div class="detail-layout">
            <div>
                <img class="detail-image" src="${course.image}"
                     alt="${course.title}">
            </div>

            <div class="detail-info">
                <span class="eyebrow">${course.category}</span>
                <h1>${course.title}</h1>
                <p>${course.description}</p>

                <p>👨‍🏫 Преподаватель: ${course.teacher}</p>
                <p>⭐ Рейтинг: ${course.rating}</p>
                <p>🕒 Продолжительность: ${course.duration}</p>
                <p>📚 Уровень: ${course.level}</p>

                <h2>$${course.price} <del>$${course.oldPrice}</del></h2>

                <button class="primary-btn"
                    onclick="showPage('register')">
                    Записаться на курс
                </button>
            </div>
        </div>

        <div class="program">
            <h2>Программа обучения</h2>
            <ul>
                ${course.program.map(item => `<li>✓ ${item}</li>`).join("")}
            </ul>
        </div>
    `;

    showPage("courseDetails");
}

function renderCategories() {
    const home = document.getElementById("homeCategories");
    const all = document.getElementById("allCategories");

    const html = categories.map(category => `
        <div class="category-card" style="background:${category.color}"
             onclick="filterCategory('${category.name}')">
            <div class="category-icon">${category.icon}</div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
            <span>Смотреть курсы →</span>
        </div>
    `).join("");

    if (home) home.innerHTML = html;
    if (all) all.innerHTML = html;
}

function filterCategory(name) {
    showPage("courses");
    document.getElementById("categoryFilter").value = name;
    renderCourses();
}

function renderTeachers() {
    const container = document.getElementById("teacherGrid");
    if (!container) return;

    container.innerHTML = teachers.map(teacher => `
        <article class="teacher-card">
            <img src="${teacher.image}" alt="${teacher.name}">
            <h3>${teacher.name}</h3>
            <p>${teacher.profession}</p>
            <span>🏆 ${teacher.experience}</span>
            <p>📚 ${teacher.courses} курсов</p>
        </article>
    `).join("");
}
