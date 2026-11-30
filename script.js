const loadBtn = document.getElementById("loadBtn");
const postsContainer = document.getElementById("postsContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function fetchPosts() {

    loading.hidden = false;
    error.hidden = true;
    postsContainer.innerHTML = "";

    try {

        const response = await fetch(
            "https://jsonplaceholde.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const posts = await response.json();

        postsContainer.innerHTML = posts.map(post => `
            <div class="post">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `).join("");

    }

    catch (err) {
        error.hidden = false;
        error.textContent =
            "Unable to load posts. Please check your internet connection or try again later.";

        console.error("API Error:", err);

    }

    finally {

        loading.hidden = true;

    }
}

loadBtn.addEventListener("click", fetchPosts);
