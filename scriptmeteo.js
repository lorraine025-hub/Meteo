
        // Éléments DOM
        const cityInput = document.getElementById('city-input');
        const searchBtn = document.getElementById('search-btn');
        const loading = document.getElementById('loading');
        const errorContainer = document.getElementById('error-container');
        const errorMessage = document.getElementById('error-message');
        const weatherContainer = document.getElementById('weather-container');
        const cityName = document.getElementById('city-name');
        const temperature = document.getElementById('temperature');
        const description = document.getElementById('description');
        const humidity = document.getElementById('humidity');
        const wind = document.getElementById('wind');
        const pressure = document.getElementById('pressure');
        const feelsLike = document.getElementById('feels-like');
        const weatherIcon = document.getElementById('weather-icon');

        // Clé API OpenWeatherMap (remplacez par votre clé)
        const apiKey = 'c27d795f524d2e2c9dbf36d4e992f071';
        
        // Événements
        searchBtn.addEventListener('click', getWeather);
        cityInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                getWeather();
            }
        });

        // Fonction pour récupérer la météo
        async function getWeather() {
            const city = cityInput.value.trim();
            
            if (!city) {
                showError('Veuillez entrer le nom d\'une ville');
                return;
            }
            
            // Afficher le chargement
            loading.style.display = 'block';
            errorContainer.style.display = 'none';
            weatherContainer.style.display = 'none';
            
            try {
                // Construction de l'URL de l'API
                const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=fr`;
                
                // Appel à l'API avec gestion des erreurs HTTP
                const response = await fetch(apiUrl);
                
                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error('Ville non trouvée. Vérifiez le nom et réessayez.');
                    } else if (response.status === 401) {
                        throw new Error('Clé API invalide. Veuillez configurer une clé API valide.');
                    } else {
                        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
                    }
                }
                
                const data = await response.json();
                
                // Affichage des données
                displayWeather(data);
                
            } catch (error) {
                // Gestion des erreurs
                if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                    showError('Erreur de réseau. Vérifiez votre connexion internet.');
                } else {
                    showError(error.message);
                }
            } finally {
                // Cacher l'indicateur de chargement
                loading.style.display = 'none';
            }
        }

        // Fonction pour afficher les données météo
        function displayWeather(data) {
            const { name } = data;
            const { temp, humidity: humid, pressure: press, feels_like } = data.main;
            const { description: desc, icon } = data.weather[0];
            const { speed } = data.wind;
            
            cityName.textContent = `${name}, ${data.sys.country}`;
            temperature.textContent = `${Math.round(temp)}°C`;
            description.textContent = desc;
            humidity.textContent = `${humid}%`;
            wind.textContent = `${speed} m/s`;
            pressure.textContent = `${press} hPa`;
            feelsLike.textContent = `${Math.round(feels_like)}°C`;
            
            // Mettre à jour l'icône météo
            weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
            weatherIcon.alt = desc;
            
            // Afficher le conteneur météo
            weatherContainer.style.display = 'block';
        }

        // Fonction pour afficher les erreurs
        function showError(message) {
            errorMessage.textContent = message;
            errorContainer.style.display = 'block';
            weatherContainer.style.display = 'none';
        }

        // Charger la météo pour une ville par défaut au chargement de la page
        window.addEventListener('load', () => {
            cityInput.value = 'Paris';
            getWeather();
        });
    