const API_KEY = "YOUR_TMDB_API_KEY";

async function searchMovies() {

    const input = document.getElementById("searchInput");
    const container = document.getElementById("movieContainer");
    const movieName = input.value.trim();

    if (movieName === "") {
        alert("Enter movie name");
        return;
    }

    container.innerHTML = "Loading movies...";

    try {

        const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(movieName)}`;

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (!response.ok) {
            throw new Error(data.status_message || "API error");
        }

        container.innerHTML = "";

        if (data.results.length === 0) {
            container.innerHTML = "No movies found";
            return;
        }

        data.results.forEach(movie => {

            const image = movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://placehold.co/200x300?text=No+Image";

            container.innerHTML += `
                <div class="movie-card">
                    <img src="${image}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p>Rating: ${movie.vote_average}</p>
                </div>
            `;

        });

    } catch (error) {

        console.error(error);
        container.innerHTML = "Error: " + error.message;

    }
}
