const API_KEY = "e06272d9169243d79f4491bc4551710f"; // Replace with your NewsAPI key
const API_URL = `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${API_KEY}`;

async function loadNews() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (!data.articles || data.articles.length === 0) {
      throw new Error("No news found.");
    }

    const articles = data.articles;

    // Main Feature News
    const main = articles[0];
    document.getElementById("main-img").src = main.urlToImage || "https://via.placeholder.com/600x300";
    document.getElementById("main-title").textContent = main.title;
    document.getElementById("main-desc").textContent = main.description || "";
    document.getElementById("main-link").href = main.url;

    // Sidebar News
    const sidebar = document.getElementById("sidebar-news");
    sidebar.innerHTML = "";
    articles.slice(1, 4).forEach(article => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${article.title}</strong>
        <p>${article.description || ""}</p>
      `;
      sidebar.appendChild(li);
    });

    // Bottom Cards
    const bottom = document.getElementById("bottom-news");
    bottom.innerHTML = "";
    articles.slice(4, 7).forEach((article, idx) => {
      const div = document.createElement("div");
      div.classList.add("card");
      div.innerHTML = `
        <img src="${article.urlToImage || 'https://via.placeholder.com/100'}" alt="News">
        <div class="card-text">
          <span>0${idx + 1}</span>
          <h3>${article.title}</h3>
          <p>${article.description || ""}</p>
        </div>
      `;
      bottom.appendChild(div);
    });

  } catch (err) {
    console.error("Failed to fetch news:", err);
    document.getElementById("main-title").textContent = "News failed to load.";
  }
}

loadNews();

