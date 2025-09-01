// Variaveis e seleção de elementos

const apikey = "f7af967cb414e30ccef6dd995b2b5fdc";
const apicountryURl = "https://flagcdn.com/";
const erroMenssageContainer = document.querySelector("#erro-message");


const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temperature span");
const descElement = document.querySelector("#description");
const weatherIconElement = document.querySelector("#weather-icon");
const countryElement = document.querySelector("#country");
const humidityElement = document.querySelector("#humidity span");
const windElement = document.querySelector("#wind span");

const weatherContainer = document.querySelector("#weather-data");

// Funções 
const getweatherData = async(city) => {

    const apiweatherURL =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}&lang=pt_br`;

    const res = await fetch(apiweatherURL);
    const data = await res.json();

    return(data);
};


const showWeatherData = async(city) => {
    //const data = await getweatherData(city);

    erroMenssageContainer.classList.add("hide");

    weatherContainer.classList.add("hide");


    try {
        const data = await getweatherData(city);

        if (data.cod !== 200) {
            erroMenssageContainer.classList.remove("hide");
            return;
        }

    cityElement.innerText = data.name;
    tempElement.innerText = parseInt(data.main.temp);
    descElement.innerText = data.weather[0].description;
    weatherIconElement.setAttribute("src", `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`);
    countryElement.setAttribute("src", `${apicountryURl}${data.sys.country.toLowerCase()}.svg`);
    humidityElement.innerText = `${data.main.humidity}%`;
    windElement.innerText = `${data.wind.speed}km/h`;

    weatherContainer.classList.remove("hide");

    } catch (error) {
        erroMenssageContainer.classList.remove("hide");
    }

};

// Eventos 
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const city = cityInput.value;
    

    showWeatherData(city);
});

cityInput.addEventListener("keyup", (e) => {

    if(e.code === "Enter"){
        const city = e.target.value;

         showWeatherData(city);
    }


});