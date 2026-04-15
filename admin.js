let currentMode = "official";

console.log("admin.js загрузился");

function getNews() {
  return JSON.parse(localStorage.getItem("news")) || [];
}

function saveNews(news) {
  localStorage.setItem("news", JSON.stringify(news));
}

function addNews() {
  const title = document.getElementById("title").value;
  const text = document.getElementById("text").value;
  const image = document.getElementById("image").value;

  const news = {
    title,
    text,
    image,
    date: new Date().toLocaleDateString()
  };

  const newsList = getNews();
  newsList.unshift(news);
  saveNews(newsList);

  renderAdminNews();

  alert("Новость добавлена!");

  document.getElementById("title").value = "";
  document.getElementById("text").value = "";
  document.getElementById("image").value = "";
}

function deleteNews(index) {
  const newsList = getNews();
  newsList.splice(index, 1);
  saveNews(newsList);
  renderAdminNews();
}

function editNews(index) {
  const newsList = getNews();
  const news = newsList[index];

  const newTitle = prompt("Новый заголовок", news.title);
  const newText = prompt("Новый текст", news.text);
  const newImage = prompt("Новая ссылка на изображение", news.image);

  if (newTitle) news.title = newTitle;
  if (newText) news.text = newText;
  if (newImage) news.image = newImage;

  saveNews(newsList);
  renderAdminNews();
}

function renderAdminNews() {
  const container = document.getElementById("admin-news");
  container.innerHTML = "";

  const newsList = getNews();

  newsList.forEach((news, index) => {
    const div = document.createElement("div");
    div.className = "admin-news-item";

    div.innerHTML = `
  <strong>${news.title}</strong>
  <small>${news.date}</small>

  <div class="actions">
    <button onclick="editNews(${index})">✏️ Редактировать</button>
    <button onclick="deleteNews(${index})">🗑 Удалить</button>
  </div>
`;

    container.appendChild(div);
  });
}


async function generateAI() {
  const titleInput = document.getElementById("aiTitle").value;
  const description = document.getElementById("aiDesc").value;

  if (!titleInput || !description) {
    showToast("Заполни событие и описание");
    return;
  }

  const response = await fetch("http://localhost:3000/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: titleInput,
      description,
      mode: currentMode
    })
  });

  const data = await response.json();

  // 🔥 теперь AI сам формирует заголовок
  document.getElementById("title").value = titleInput;
  document.getElementById("text").value = data.text;

  document.getElementById("aiTitle").value = "";
  document.getElementById("aiDesc").value = "";
}

async function generateTitle() {
  const description = document.getElementById("aiDesc").value;

  const res = await fetch("http://localhost:3000/generate-title", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ description })
  });

  const data = await res.json();

  document.getElementById("title").value = data.title;
}

/* Загрузка из файла */
const fileInput = document.getElementById("fileInput");

if (fileInput) {
  fileInput.addEventListener("change", function(event) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        saveNews(data);
        renderAdminNews();
        alert("Файл успешно загружен!");
      } catch {
        alert("Ошибка в формате файла!");
      }
    };

    reader.readAsText(file);
  });
}


window.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".mode");

  console.log("Кнопки:", buttons);

  if (buttons.length === 0) {
    console.error("❌ Кнопки режимов не найдены");
    return;
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentMode = btn.dataset.mode;
    });
  });
});


function previewNews() {
  const title = document.getElementById("title").value;
  const text = document.getElementById("text").value;

  if (!title || !text) {
    showToast("Заполни заголовок и текст");
    return;
  }

  const image = document.getElementById("image").value;
  const preview = document.getElementById("preview");

  preview.innerHTML = `
    <h2>${title}</h2>
    ${image ? `<img src="${image}" style="width:100%; border-radius:10px;">` : ""}
    <p>${text}</p>
  `;

  preview.classList.remove("hidden");
}

function saveDraft() {
  const draft = {
    title: document.getElementById("title").value,
    text: document.getElementById("text").value,
    image: document.getElementById("image").value
  };

  localStorage.setItem("draft", JSON.stringify(draft));
  alert("Черновик сохранён");
}

function loadDraft() {
  const draft = JSON.parse(localStorage.getItem("draft"));

  if (!draft) return;

  document.getElementById("title").value = draft.title;
  document.getElementById("text").value = draft.text;
  document.getElementById("image").value = draft.image;
}
function showToast(message) {
  const toast = document.getElementById("toast");

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

/* Инициализация */
renderAdminNews();