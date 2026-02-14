// Random Dog API************************************
const dogContainer = document.getElementById('dog-output');
const dogImg = document.getElementById('dog')
// Get random dog function
async function getDogImage() {
    // Fetch the data from the dog API and wait for the response to come back
    const response = await fetch('https://dog.ceo/api/breeds/image/random');
    console.log(response)
    const data = await response.json();
    console.log(data);

    // clear previous Image
    dogContainer.innerHTML = "";

    // Create an image element
    const img = document.createElement('img');
    img.src = data.message;
    console.log(data.message)
    // Append the image to dog container
    dogContainer.appendChild(img)
}
// End of random

// Get Weather function***********************************
const weatherOutput = document.getElementById('weather-output')
async function getWeather() {
    // Fetch the data from the weather api
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.2626&longitude=-71.8023&current=temperature_2m&timezone=America%2FNew_York&temperature_unit=fahrenheit');
    const data = await response.json();
    console.log(data)

    // Clear the weather content everytime the get weather function is called so it doesnt reapeat
    weatherOutput.innerHTML = ''
    // Creates the HTML that will be added to the weather output div
    const weatherContent = (`<div><h3>Temperature in worcester</h3><p>${data.current.temperature_2m}&deg;F</p></div>`);
    ;
    weatherOutput.innerHTML = weatherContent;

}
// End of weather

// Get a Random Cat Image Function*****************************
const catOutput = document.getElementById('cat-output')

async function getCatImage() {
    const response = await fetch('https://api.thecatapi.com/v1/images/search');
    const data = await response.json();
    console.log(data[0].url)

    catOutput.innerHTML = '';

    let img = document.createElement('img');
    img.src = data[0].url;

    catOutput.appendChild(img)
}
// End of random cat

// Get Pokemon Function*************************************
async function getPokemon() {
    const pokemonOutput = document.getElementById('pokemon-output')
    const pokemonName = document.getElementById('pokemonName').value.toLowerCase();

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
    const data = await response.json();
    console.log(data)

    pokemonOutput.innerHTML = "";

    const img = document.createElement('img');
    img.id = "pokemonSprite";
    img.src = data.sprites.front_default;
    pokemonOutput.appendChild(img);
}
// End of peokmon

// Function Get Movies**************************************
async function getMovies() {
    const movieOutput = document.getElementById('movies-output')

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwNGY2OTkzMjg0NWQ3MWJlYWI1YzgzMzQwNjlhNTNjZCIsIm5iZiI6MTc3MDgyNzYwNS40MDUsInN1YiI6IjY5OGNhZjU1ZDA4MjhhYjNlYTQyNWQ0ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RFdM2-DrYiu3O-JGcVkiH_pcwizXhl2UYQ6W3T9oHoY'
        }
    }

    fetch('https://api.themoviedb.org/3/trending/movie/week?language=en-US', options)
        .then(res => {
            return res.json();
        })

        .then(data => {
            movieOutput.innerHTML = '';

            const randomMovie = Math.floor(Math.random() * data.results.length)
            const movieContent = `<div class="tile"> <h3>Movie Title</h3> <p>${data.results[randomMovie].title}</p></div> <div class="overview"><h3>Description</h3><p>${data.results[randomMovie].overview}</p></div>`;

            movieOutput.innerHTML = movieContent;
        })
        .catch(err => console.error(err));
}
// End of Get movies


// Function get github user****************************************
async function getGitHubUser() {
    const githubOutput = document.getElementById('github-output')
    let input = document.getElementById('userName');
    let userName = input.value;
    console.log(userName)
    // Fetch data from github 
    const response = await fetch(`https://api.github.com/users/${userName}`);
    const data = await response.json();
    console.log(data)

    githubOutput.innerHTML = '';
    let currentUser = data.html_url;
    console.log(currentUser)
    const url = document.createElement('a');
    url.textContent = 'View Profile';
    url.href = currentUser;
    githubOutput.appendChild(url);
}
// End of git hub

// Random Joke Function*******************************************
async function getJoke() {
    const jokeOutput = document.getElementById('joke-output')

    // Fetch data from joke api
    const response = await fetch('https://v2.jokeapi.dev/joke/Programming?type=single');
    const data = await response.json();
    console.log(data);
    jokeOutput.innerHTML = '';
    const jokeText = document.createElement('p');
    jokeText.textContent = data.joke;
    jokeOutput.appendChild(jokeText);
}
// End of joke 