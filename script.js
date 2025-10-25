/* ===========================================
   🎬 VIBEFLIX MOVIE APP - BEGINNER FRIENDLY
   =========================================== */

// 📋 STEP 1: CONFIGURATION SETTINGS
// These are the settings that control how our app works
const API_KEY = '3fe60b3e801a0a79cef6cec11decdc8c'; // Your TMDb API key
const API_BASE_URL = 'https://api.themoviedb.org/3'; // The main website for movie data
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'; // Where movie posters are stored

// 📋 STEP 2: GET HTML ELEMENTS
// These are the parts of our webpage that we want to control
const searchInput = document.getElementById('searchBox'); // The search box where users type
const movieContainer = document.getElementById('movieGrid'); // Where we show the movies
const appTitle = document.getElementById('appTitle'); // The editable app title

/* ===========================================
   🚀 STEP 3: START THE APP WHEN PAGE LOADS
   =========================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🎬 VibeFlix app is starting...');

    // Show popular movies when the page first loads
    loadPopularMovies();

    // Listen for when user types in the search box
    searchInput.addEventListener('input', waitAndSearch);

    // Make the title editable with special effects
    setupEditableTitle();
});

/* ===========================================
   ⏱️ STEP 4: WAIT BEFORE SEARCHING
   =========================================== */
// This function waits 500 milliseconds after user stops typing before searching
// This prevents too many requests to the API
function waitAndSearch() {
    // Clear any existing timer
    clearTimeout(waitAndSearch.timer);

    // Set a new timer to search after 500ms
    waitAndSearch.timer = setTimeout(function () {
        searchForMovies();
    }, 500);
}

/* ===========================================
   🎬 STEP 5: LOAD POPULAR MOVIES
   =========================================== */
async function loadPopularMovies() {
    console.log('📡 Loading popular movies...');

    try {
        // Show loading spinner
        showLoadingSpinner();

        // Make request to get popular movies
        const apiUrl = `${API_BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
        const response = await fetch(apiUrl);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        // Convert response to JavaScript object
        const movieData = await response.json();

        // Display the movies on the page
        displayMoviesOnPage(movieData.results);

    } catch (error) {
        console.error('❌ Error loading popular movies:', error);
        showErrorMessage('Failed to load popular movies. Please check your internet connection.');
    }
}

/* ===========================================
   🔍 STEP 6: SEARCH FOR MOVIES
   =========================================== */
async function searchForMovies() {
    // Get what the user typed
    const searchTerm = searchInput.value.trim();

    console.log('🔍 User searched for:', searchTerm);

    // If search box is empty, show popular movies
    if (searchTerm.length === 0) {
        loadPopularMovies();
        return;
    }

    // Don't search for very short terms
    if (searchTerm.length < 2) {
        return;
    }

    try {
        // Show loading spinner
        showLoadingSpinner();

        // Make request to search for movies
        const apiUrl = `${API_BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(searchTerm)}&page=1&include_adult=false`;
        const response = await fetch(apiUrl);

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        // Convert response to JavaScript object
        const movieData = await response.json();

        // Display the search results
        displayMoviesOnPage(movieData.results);

    } catch (error) {
        console.error('❌ Error searching movies:', error);
        showErrorMessage('Failed to search movies. Please try again.');
    }
}

/* ===========================================
   🎨 STEP 7: DISPLAY MOVIES ON THE PAGE
   =========================================== */
function displayMoviesOnPage(movies) {
    console.log('🎨 Displaying movies on page...');

    // Check if we have any movies to show
    if (!movies || movies.length === 0) {
        movieContainer.innerHTML = '<div class="no-results">No movies found. Try a different search term.</div>';
        return;
    }

    // Create HTML for each movie and put them all together
    let allMovieCards = '';
    for (let i = 0; i < movies.length; i++) {
        allMovieCards += createSingleMovieCard(movies[i]);
    }

    // Put all the movie cards into the webpage
    movieContainer.innerHTML = allMovieCards;
}

/* ===========================================
   🎭 STEP 8: CREATE A SINGLE MOVIE CARD
   =========================================== */
function createSingleMovieCard(movie) {
    // Get movie information, with fallbacks if data is missing
    const moviePoster = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/200x300?text=No+Image';
    const movieTitle = movie.title || 'Unknown Title';
    const movieRating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const movieYear = movie.release_date ? new Date(movie.release_date).getFullYear() : '';

    // Create the HTML for this movie card
    return `
        <div class="movieCard">
            <img src="${moviePoster}" alt="${movieTitle}" class="poster" loading="lazy" />
            <h2 class="movieTitle">${movieTitle}</h2>
            <p class="movieRating">⭐ ${movieRating}</p>
            ${movieYear ? `<p class="movieYear">${movieYear}</p>` : ''}
        </div>
    `;
}

/* ===========================================
   ⏳ STEP 9: SHOW LOADING SPINNER
   =========================================== */
function showLoadingSpinner() {
    movieContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading movies...</p>
        </div>
    `;
}

/* ===========================================
   ❌ STEP 10: SHOW ERROR MESSAGE
   =========================================== */
function showErrorMessage(message) {
    movieContainer.innerHTML = `
        <div class="error">
            <p>❌ ${message}</p>
            <button onclick="loadPopularMovies()" class="retry-btn">Try Again</button>
        </div>
    `;
}