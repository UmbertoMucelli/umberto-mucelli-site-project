const params = new URLSearchParams(window.location.search);
const articleId = params.get("id");

fetch("./articles.json")
    .then(response => response.json())
    .then(articles => {
        const article = articles.find(
            article => String(article.id) === articleId
        );

        if (article) {
            document.getElementById("article-title").textContent = article.title;
            document.getElementById("article-date").textContent = article.date;
            document.getElementById("article-content").textContent = article.content;
        } else {
            document.getElementById("article-title").textContent = "Article not found";
        }
    })
    .catch(error => console.error(error));