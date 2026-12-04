document.addEventListener("DOMContentLoaded", () => {
    const newsContainer = document.getElementById("newsContainer");
    const loading = document.getElementById("loading");

    function fetchNews(category = "cooking", query = "") {
        loading.style.display = "block";
        fetch(`/news?category=${category}&q=${query}`)
            .then(res => res.json())
            .then(data => {
                newsContainer.innerHTML = "";

                if (data.status !== "ok" || !data.articles) {
                    newsContainer.innerHTML = `<p class="text-danger">Failed to load news.</p>`;
                    loading.style.display = "none";
                    return;
                }

                data.articles.forEach(article => {
                    const col = document.createElement("div");
                    col.className = "col-md-4";
                    col.innerHTML = `
                        <div class="card h-100 shadow">
                            <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" class="card-img-top" alt="News Image">
                            <div class="card-body">
                                <h5 class="card-title">${article.title}</h5>
                                <p class="card-text">${article.description || ''}</p>
                                <a href="${article.url}" class="btn btn-primary" target="_blank">Read More</a>
                            </div>
                        </div>
                    `;
                    newsContainer.appendChild(col);
                });

                loading.style.display = "none";
            })
            .catch(err => {
                newsContainer.innerHTML = `<p class="text-danger">Error: ${err.message}</p>`;
                loading.style.display = "none";
            });
    }

    // Load default cooking news
    fetchNews();

    // Handle nav clicks
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            fetchNews(link.getAttribute("data-category"));
        });
    });

    // Handle search
    document.getElementById("searchBtn").addEventListener("click", () => {
        const query = document.getElementById("searchInput").value;
        fetchNews("cooking", query);
    });
});

