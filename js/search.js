
const pages = [
    {
        title: "ABOUT ME",
        url: "aboutme.html",
        keywords: "about me profile personal introduction"
    },
    {
        title: "SKILLS",
        url: "skills.html",
        keywords: "skills programming coding html css javascript"
    },
    {
        title: "MY PROJECTS",
        url: "myprojects.html",
        keywords: "projects portfolio websites applications games"
    }
];

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchResults = document.getElementById("searchResults");

function searchWebsite() {
    const keyword = searchInput.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (!keyword) {
        searchResults.textContent = "Please enter a search term.";
        return;
    }

    const results = pages.filter(page =>
        page.title.toLowerCase().includes(keyword) ||
        page.keywords.toLowerCase().includes(keyword)
    );

    if (results.length === 0) {
        searchResults.textContent = "No results found.";
        return;
    }

    results.forEach(page => {
        const paragraph = document.createElement("p");
        const link = document.createElement("a");

        link.href = page.url;
        link.textContent = page.title;

        paragraph.appendChild(link);
        searchResults.appendChild(paragraph);
    });
}

searchButton.addEventListener("click", searchWebsite);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchWebsite();
    }
});
