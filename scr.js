// API Configuration
const API_CONFIG = {
    weather: {
        key: 'demo', // In a real app, you'd use a proper API key
        baseUrl: 'https://api.openweathermap.org/data/2.5/weather'
    },
    jokes: {
        baseUrl: 'https://v2.jokeapi.dev/joke'
    },
    quotes: {
        baseUrl: 'https://api.quotable.io/random'
    },
    facts: {
        baseUrl: 'http://numbersapi.com'
    }
};

// Application State
const appState = {
    currentTab: 'weather',
    stats: {
        jokesViewed: 0,
        quotesRead: 0,
        factsLearned: 0,
        favoriteJokeCategory: {},
        favoriteAuthor: {},
        favoriteFactType: {}
    }
};

// DOM Elements
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Weather elements
const cityInput = document.getElementById('city-input');
const searchWeatherBtn = document.getElementById('search-weather');
const weatherLoading = document.getElementById('weather-loading');
const weatherError = document.getElementById('weather-error');
const weatherDisplay = document.getElementById('weather-display');

// Jokes elements
const getJokeBtn = document.getElementById('get-joke');
const jokeCategorySelect = document.getElementById('joke-category');
const jokeLoading = document.getElementById('joke-loading');
const jokeDisplay = document.getElementById('joke-display');

// Quotes elements
const getQuoteBtn = document.getElementById('get-quote');
const getRandomQuoteBtn = document.getElementById('get-random-quote');
const quoteLoading = document.getElementById('quote-loading');
const quoteDisplay = document.getElementById('quote-display');

// Facts elements
const getNumberFactBtn = document.getElementById('get-number-fact');
const getDateFactBtn = document.getElementById('get-date-fact');
const numberInput = document.getElementById('number-input');
const factLoading = document.getElementById('fact-loading');
const factDisplay = document.getElementById('fact-display');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    initializeEventListeners();
    loadStoredStats();
});

// Tab Management
function initializeTabs() {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Update active tab button
    tabButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update active tab content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    appState.currentTab = tabName;
}

// Event Listeners
function initializeEventListeners() {
    // Weather
    searchWeatherBtn.addEventListener('click', searchWeather);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchWeather();
    });
    
    // Jokes
    getJokeBtn.addEventListener('click', fetchJoke);
    
    // Quotes
    getQuoteBtn.addEventListener('click', fetchQuote);
    getRandomQuoteBtn.addEventListener('click', fetchRandomQuote);
    
    // Facts
    getNumberFactBtn.addEventListener('click', fetchNumberFact);
    getDateFactBtn.addEventListener('click', fetchDateFact);
}

// Weather API Functions
async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    showLoading('weather');
    hideError('weather');
    hideDisplay('weather');
    
    try {
        // Simulated weather data since we can't use real API keys in this demo
        const weatherData = await simulateWeatherAPI(city);
        displayWeatherData(weatherData);
    } catch (error) {
        showError('weather');
        console.error('Weather API Error:', error);
    }
}

async function simulateWeatherAPI(city) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate weather data for demo purposes
    const weatherSimulations = {
        'london': {
            name: 'London',
            country: 'GB',
            temp: 15,
            feels_like: 13,
            humidity: 78,
            pressure: 1013,
            wind_speed: 3.2,
            description: 'overcast clouds',
            icon: '☁️'
        },
        'new york': {
            name: 'New York',
            country: 'US',
            temp: 22,
            feels_like: 25,
            humidity: 65,
            pressure: 1015,
            wind_speed: 4.1,
            description: 'clear sky',
            icon: '☀️'
        },
        'tokyo': {
            name: 'Tokyo',
            country: 'JP',
            temp: 18,
            feels_like: 20,
            humidity: 72,
            pressure: 1018,
            wind_speed: 2.8,
            description: 'few clouds',
            icon: '⛅'
        },
        'paris': {
            name: 'Paris',
            country: 'FR',
            temp: 16,
            feels_like: 14,
            humidity: 68,
            pressure: 1012,
            wind_speed: 3.5,
            description: 'light rain',
            icon: '🌧️'
        }
    };
    
    const cityKey = city.toLowerCase();
    if (weatherSimulations[cityKey]) {
        return weatherSimulations[cityKey];
    } else {
        // Generate random weather data for unknown cities
        return {
            name: city,
            country: 'Unknown',
            temp: Math.floor(Math.random() * 30) + 5,
            feels_like: Math.floor(Math.random() * 30) + 5,
            humidity: Math.floor(Math.random() * 40) + 40,
            pressure: Math.floor(Math.random() * 50) + 1000,
            wind_speed: Math.floor(Math.random() * 10) + 1,
            description: 'partly cloudy',
            icon: '⛅'
        };
    }
}

function displayWeatherData(data) {
    document.getElementById('weather-city').textContent = data.name;
    document.getElementById('weather-country').textContent = getCountryName(data.country);
    document.getElementById('weather-description').textContent = data.description;
    document.getElementById('weather-temperature').textContent = `${data.temp}°C`;
    document.getElementById('weather-icon').textContent = data.icon;
    document.getElementById('feels-like').textContent = `${data.feels_like}°C`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('wind-speed').textContent = `${data.wind_speed} km/h`;
    document.getElementById('pressure').textContent = `${data.pressure} hPa`;
    
    hideLoading('weather');
    showDisplay('weather');
}

function getCountryName(code) {
    const countries = {
        'GB': 'United Kingdom',
        'US': 'United States',
        'JP': 'Japan',
        'FR': 'France'
    };
    return countries[code] || code;
}

// Jokes API Functions
async function fetchJoke() {
    const category = jokeCategorySelect.value;
    showLoading('joke');
    
    try {
        let url = `${API_CONFIG.jokes.baseUrl}`;
        if (category !== 'Any') {
            url += `/${category}`;
        } else {
            url += '/Any';
        }
        url += '?blacklistFlags=nsfw,religious,political,racist,sexist,explicit';
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.error) {
            throw new Error('Failed to fetch joke');
        }
        
        displayJoke(data);
        updateJokeStats(category, data.type);
    } catch (error) {
        console.error('Joke API Error:', error);
        displayFallbackJoke();
    }
}

function displayJoke(data) {
    const jokeText = document.getElementById('joke-text');
    const jokeSetup = document.getElementById('joke-setup');
    const jokeDelivery = document.getElementById('joke-delivery');
    const categoryDisplay = document.getElementById('joke-category-display');
    const typeDisplay = document.getElementById('joke-type');
    
    if (data.type === 'twopart') {
        jokeText.classList.add('hidden');
        jokeSetup.classList.remove('hidden');
        jokeDelivery.classList.remove('hidden');
        jokeSetup.textContent = data.setup;
        jokeDelivery.textContent = data.delivery;
    } else {
        jokeText.classList.remove('hidden');
        jokeSetup.classList.add('hidden');
        jokeDelivery.classList.add('hidden');
        jokeText.textContent = data.joke;
    }
    
    categoryDisplay.textContent = data.category || 'General';
    typeDisplay.textContent = data.type === 'twopart' ? 'Two-part' : 'Single';
    
    hideLoading('joke');
}

function displayFallbackJoke() {
    const fallbackJokes = [
        {
            joke: "Why don't scientists trust atoms? Because they make up everything!",
            category: "Science",
            type: "single"
        },
        {
            setup: "Why did the scarecrow win an award?",
            delivery: "He was outstanding in his field!",
            category: "Miscellaneous",
            type: "twopart"
        },
        {
            joke: "I told my wife she was drawing her eyebrows too high. She looked surprised.",
            category: "Miscellaneous",
            type: "single"
        }
    ];
    
    const randomJoke = fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
    displayJoke(randomJoke);
}

function updateJokeStats(category, type) {
    appState.stats.jokesViewed++;
    
    if (!appState.stats.favoriteJokeCategory[category]) {
        appState.stats.favoriteJokeCategory[category] = 0;
    }
    appState.stats.favoriteJokeCategory[category]++;
    
    updateStatsDisplay();
    saveStats();
}

// Quotes API Functions
async function fetchQuote() {
    showLoading('quote');
    
    try {
        const response = await fetch(`${API_CONFIG.quotes.baseUrl}`);
        const data = await response.json();
        displayQuote(data);
        updateQuoteStats(data.author);
    } catch (error) {
        console.error('Quote API Error:', error);
        displayFallbackQuote();
    }
}

async function fetchRandomQuote() {
    showLoading('quote');
    
    try {
        const response = await fetch(`${API_CONFIG.quotes.baseUrl}?minLength=50`);
        const data = await response.json();
        displayQuote(data);
        updateQuoteStats(data.author);
    } catch (error) {
        console.error('Quote API Error:', error);
        displayFallbackQuote();
    }
}

function displayQuote(data) {
    document.getElementById('quote-text').textContent = data.content;
    document.getElementById('quote-author').textContent = data.author;
    hideLoading('quote');
}

function displayFallbackQuote() {
    const fallbackQuotes = [
        {
            content: "The only way to do great work is to love what you do.",
            author: "Steve Jobs"
        },
        {
            content: "Innovation distinguishes between a leader and a follower.",
            author: "Steve Jobs"
        },
        {
            content: "Life is what happens to you while you're busy making other plans.",
            author: "John Lennon"
        }
    ];
    
    const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    displayQuote(randomQuote);
    updateQuoteStats(randomQuote.author);
}

function updateQuoteStats(author) {
    appState.stats.quotesRead++;
    
    if (!appState.stats.favoriteAuthor[author]) {
        appState.stats.favoriteAuthor[author] = 0;
    }
    appState.stats.favoriteAuthor[author]++;
    
    updateStatsDisplay();
    saveStats();
}

// Facts API Functions
async function fetchNumberFact() {
    const number = numberInput.value || Math.floor(Math.random() * 1000);
    showLoading('fact');
    
    try {
        const response = await fetch(`${API_CONFIG.facts.baseUrl}/${number}`);
        const data = await response.text();
        displayFact(data, 'Number');
        updateFactStats('Number');
    } catch (error) {
        console.error('Fact API Error:', error);
        displayFallbackFact('Number');
    }
}

async function fetchDateFact() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    
    showLoading('fact');
    
    try {
        const response = await fetch(`${API_CONFIG.facts.baseUrl}/${month}/${day}/date`);
        const data = await response.text();
        displayFact(data, 'Date');
        updateFactStats('Date');
    } catch (error) {
        console.error('Fact API Error:', error);
        displayFallbackFact('Date');
    }
}

function displayFact(factText, type) {
    document.getElementById('fact-text').textContent = factText;
    document.getElementById('fact-type').textContent = type;
    hideLoading('fact');
}

function displayFallbackFact(type) {
    const fallbackFacts = {
        'Number': [
            "42 is the answer to the Ultimate Question of Life, the Universe, and Everything in The Hitchhiker's Guide to the Galaxy.",
            "The number 7 is considered lucky in many cultures around the world.",
            "Zero was invented in India around the 5th century CE."
        ],
        'Date': [
            "Today is a great day to learn something new!",
            "Every day is a chance to make a positive difference.",
            "This date in history has seen many remarkable events."
        ]
    };
    
    const facts = fallbackFacts[type];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    displayFact(randomFact, type);
    updateFactStats(type);
}

function updateFactStats(type) {
    appState.stats.factsLearned++;
    
    if (!appState.stats.favoriteFactType[type]) {
        appState.stats.favoriteFactType[type] = 0;
    }
    appState.stats.favoriteFactType[type]++;
    
    updateStatsDisplay();
    saveStats();
}

// Utility Functions
function showLoading(type) {
    document.getElementById(`${type}-loading`).classList.remove('hidden');
}

function hideLoading(type) {
    document.getElementById(`${type}-loading`).classList.add('hidden');
}

function showError(type) {
    document.getElementById(`${type}-error`).classList.remove('hidden');
}

function hideError(type) {
    document.getElementById(`${type}-error`).classList.add('hidden');
}

function showDisplay(type) {
    document.getElementById(`${type}-display`).classList.remove('hidden');
}

function hideDisplay(type) {
    document.getElementById(`${type}-display`).classList.add('hidden');
}

// Stats Management
function updateStatsDisplay() {
    // Update jokes stats
    document.getElementById('jokes-count').textContent = appState.stats.jokesViewed;
    const favoriteJokeCategory = getMostFrequent(appState.stats.favoriteJokeCategory);
    document.getElementById('favorite-joke-category').textContent = favoriteJokeCategory || 'None';
    
    // Update quotes stats
    document.getElementById('quotes-count').textContent = appState.stats.quotesRead;
    const favoriteAuthor = getMostFrequent(appState.stats.favoriteAuthor);
    document.getElementById('favorite-author').textContent = favoriteAuthor || 'None';
    
    // Update facts stats
    document.getElementById('facts-count').textContent = appState.stats.factsLearned;
    const favoriteFactType = getMostFrequent(appState.stats.favoriteFactType);
    document.getElementById('favorite-fact-type').textContent = favoriteFactType || 'None';
}

function getMostFrequent(obj) {
    let maxKey = null;
    let maxCount = 0;
    
    for (const [key, count] of Object.entries(obj)) {
        if (count > maxCount) {
            maxCount = count;
            maxKey = key;
        }
    }
    
    return maxKey;
}

function saveStats() {
    localStorage.setItem('apiDashboardStats', JSON.stringify(appState.stats));
}

function loadStoredStats() {
    const stored = localStorage.getItem('apiDashboardStats');
    if (stored) {
        appState.stats = { ...appState.stats, ...JSON.parse(stored) };
        updateStatsDisplay();
    }
}

// Add some visual feedback for button clicks
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('action-btn') || e.target.classList.contains('search-btn')) {
        e.target.style.transform = 'translateY(0px) scale(0.98)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                switchTab('weather');
                break;
            case '2':
                e.preventDefault();
                switchTab('jokes');
                break;
            case '3':
                e.preventDefault();
                switchTab('quotes');
                break;
            case '4':
                e.preventDefault();
                switchTab('facts');
                break;
        }
    }
});

// Initialize with some sample data
setTimeout(() => {
    if (appState.stats.jokesViewed === 0) {
        // Add some sample stats for demonstration
        appState.stats.jokesViewed = 5;
        appState.stats.quotesRead = 3;
        appState.stats.factsLearned = 7;
        appState.stats.favoriteJokeCategory = { 'Programming': 3, 'Miscellaneous': 2 };
        appState.stats.favoriteAuthor = { 'Steve Jobs': 2, 'Albert Einstein': 1 };
        appState.stats.favoriteFactType = { 'Number': 4, 'Date': 3 };
        updateStatsDisplay();
    }
}, 1000);