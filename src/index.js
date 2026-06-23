import { API_KEY } from './api.js';

const weatherForm = document.querySelector('weather-form');

// ---> inputs
const cityName = document.getElementById('city-name');
const cityId = document.getElementById('city-id');

const getByName = document.getElementById('by-name');
const getById = document.getElementById('by-id');

// ---> result elements
const temperature = document.getElementById('temperature');
const windSpeed = document.getElementById('wind');
const humidity = document.getElementById('humidity');

// ---> buttons
const cancelBtn = document.getElementById('cancel-btn');

getByName.addEventListener('change', (event) => {
    const radioName = event.target.checked;
    if (radioName) {
        cityId.disabled = true;
        cityId.value = '';
        cityName.disabled = false;
    }
});

getById.addEventListener('change', (event) => {
    const radioId = event.target.checked;
    if (radioId) {
        cityName.disabled = true;
        cityName.value = '';
        cityId.disabled = false;
    }
});

// const c = 'London';
// const id = 22223;

// function getWeather() {
//     let url = 'https://api.openweathermap.org/data/2.5/weather?q=';

//     fetch(`${url}${с}&appid=${API_KEY}&units=metric`)
//         .then((weather) => {
//             console.log(weather);
//             return weather.json();
//         })
//         .then((data) => {
//             console.log(data);
//         });
// }

// getWeather();

async function getWeather(inputValue, searchType) {
    let baseUrl = 'https://api.openweathermap.org/data/2.5/weather?';
    let url = '';
    let data;

    if (searchType === 'name') {
        url = `${baseUrl}q=${inputValue}&appid=${API_KEY}&units=metric`;
    } else {
        url = `${baseUrl}id=${inputValue}&appid=${API_KEY}&units=metric`;
    }

    let response = await fetch(url);
    data = await response.json();
    console.log(data);

    temperature.textContent = data.main.temp;
    windSpeed.textContent = data.wind.speed;
    humidity.textContent = data.main.humidity;
}

getWeather('Odessa', 'name');
