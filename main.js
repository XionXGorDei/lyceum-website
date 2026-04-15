const container = document.getElementById("news-container");

const newsList = JSON.parse(localStorage.getItem("news")) || [];

newsList.forEach(news => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${news.image}">
    <div class="card-content">
      <h3>${news.title}</h3>
      <p>${news.text}</p>
      <div class="date">${news.date}</div>
    </div>
  `;

  card.onclick = () => openModal(news);

  container.appendChild(card);
});
function openModal(news) {
  document.getElementById("modal-title").innerText = news.title;
  document.getElementById("modal-date").innerText = news.date;
  document.getElementById("modal-image").src = news.image;
  document.getElementById("modal-text").innerText = news.text;

  document.getElementById("news-modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("news-modal").classList.add("hidden");
}

window.onclick = function(event) {
  const modal = document.getElementById("news-modal");
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
};

