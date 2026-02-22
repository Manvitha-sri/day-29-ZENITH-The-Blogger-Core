const API = "/api";

async function fetchPosts() {
  const res = await fetch(API);
  const posts = await res.json();

  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(post => {
    container.innerHTML += `
      <div class="card">
        <h2>${post.title}</h2>
        <p>${post.category}</p>
        <button onclick="deletePost('${post._id}')">Delete</button>
      </div>
    `;
  });
}

async function deletePost(id) {
  await fetch(`${API}?id=${id}`, { method: "DELETE" });
  fetchPosts();
}

function toggleMode() {
  document.body.classList.toggle("dark");
}

fetchPosts();