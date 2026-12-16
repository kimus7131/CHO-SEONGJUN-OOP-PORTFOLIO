// =========================
// Project Class
// =========================

class Project {

    constructor(title, category, description, year, image, skills) {
        this.title = title;
        this.category = category;
        this.description = description;
        this.year = year;
        this.image = image;
        this.skills = skills;
    }
}


// =========================
// Portfolio Manager Class
// =========================

class PortfolioManager {

    constructor() {
        this.projects = [];
    }

    addProject(project) {
        if (!(project instanceof Project)) {
            return false;
        }

        if (
            !project.title.trim() ||
            !project.category.trim() ||
            !project.description.trim() ||
            !Number.isInteger(project.year)
        ) {
            return false;
        }

        const duplicate = this.projects.some(
            item => item.title.toLowerCase() === project.title.toLowerCase()
        );

        if (duplicate) {
            return false;
        }

        this.projects.push(project);
        return true;
    }

    getAllProjects() {
        return [...this.projects];
    }

    searchProject(keyword) {
        const searchText = keyword.trim().toLowerCase();

        return this.projects.filter(project =>
            project.title.toLowerCase().includes(searchText)
        );
    }

    filterByCategory(projects, category) {
        if (category === "All") {
            return [...projects];
        }

        return projects.filter(
            project => project.category === category
        );
    }

    sortProjects(projects, sortType) {
        const sortedProjects = [...projects];

        if (sortType === "newest") {
            sortedProjects.sort((a, b) => b.year - a.year);
        }
        else if (sortType === "oldest") {
            sortedProjects.sort((a, b) => a.year - b.year);
        }
        else if (sortType === "name") {
            sortedProjects.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return sortedProjects;
    }

    getFilteredProjects(keyword, category, sortType) {
        const searched = this.searchProject(keyword);
        const filtered = this.filterByCategory(searched, category);

        return this.sortProjects(filtered, sortType);
    }
}


// =========================
// Portfolio View Class
// =========================

class PortfolioView {

    constructor(container, noResults) {
        this.container = container;
        this.noResults = noResults;
    }

    render(projects) {
        this.container.innerHTML = "";

        if (projects.length === 0) {
            this.noResults.style.display = "block";
            return;
        }

        this.noResults.style.display = "none";

        projects.forEach(project => {

            const card = document.createElement("article");
            card.className = "project-card";

            const info = document.createElement("div");
            info.className = "project-info";

            const category = document.createElement("span");
            category.textContent = project.category.toUpperCase();

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const skills = document.createElement("small");
            skills.textContent = project.skills;

            info.append(category, title, description, skills);
            card.appendChild(info);

            this.container.appendChild(card);
        });
    }
}


// =========================
// Create Portfolio Manager
// =========================

const portfolio = new PortfolioManager();


// =========================
// Add Projects
// =========================

portfolio.addProject(new Project(
    "Android Applications",
    "Mobile",
    "Exploring Android application development using Kotlin and Android Studio.",
    2026,
    "images/project1.jpg",
    "KOTLIN · ANDROID STUDIO"
));

portfolio.addProject(new Project(
    "MyClub",
    "Web",
    "A web programming project focused on website structure and functionality.",
    2026,
    "images/project2.jpg",
    "HTML · CSS · JAVASCRIPT"
));

portfolio.addProject(new Project(
    "MyBlog",
    "Web",
    "Designing and developing a personal blog through HTML and CSS.",
    2026,
    "images/project3.jpg",
    "HTML · CSS"
));


// =========================
// Connect HTML Elements
// =========================

const projectContainer = document.getElementById("projectContainer");
const noResults = document.getElementById("noResults");

const searchInput = document.getElementById("projectSearch");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("projectSort");

const portfolioView = new PortfolioView(
    projectContainer,
    noResults
);


// =========================
// Update Projects
// =========================

function updateProjects() {

    const keyword = searchInput.value;
    const category = categoryFilter.value;
    const sortType = sortSelect.value;

    const results = portfolio.getFilteredProjects(
        keyword,
        category,
        sortType
    );

    portfolioView.render(results);
}


// =========================
// Event Listeners
// =========================

searchInput.addEventListener("input", updateProjects);

categoryFilter.addEventListener("change", updateProjects);

sortSelect.addEventListener("change", updateProjects);


// =========================
// Initial Display
// =========================

updateProjects();