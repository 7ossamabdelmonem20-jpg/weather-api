//VARIABLES & DOM SELECTION
const baseURL = `https://api.weatherapi.com/v1`;
const endPoint = `/forecast.json`;
const APIKey = `e5037c0a46804d8483a225943240201`;
const rowData = document.querySelector("#container");
const searchInput = document.querySelector("input");



let weatherData = {};
//EXPRESSION FUNCTIONS 
let getDateDetails = (dates)=>{
    const date=new Date(dates);
    const weekDays=date.toLocaleString("en-US",{
        weekday:"long"
    });
    const Day=date.toLocaleString("en-US",{
        day:"2-digit",      
    });
    const month = date.toLocaleString("en-US",{
        month:"long"
    })
    return{weekDays,Day,month};
    
}
let displayWeatherData = (array)=>{
    let cartona =``;
    for(let i=0; i <array.length;i++){
        let{weekDays,Day,month}=getDateDetails(array[i].date);
        cartona+=`
            <div class="col-md-6 col-lg-4">
                        <div class="card text-white">
                            <div class="d-flex justify-content-between align-items-center fs-3">
                                <p>${weekDays}</p>
                                <p>${Day} ${month}</p>
                            </div>
                            <div class="fs-4">
                                ${i === 0 ? `
                                    <p class="text-start">
                                        ${weatherData.location.name}
                                    </p>
                                    `:``}

                                <div class="d-flex flex-column justify-content-between align-items-center">
                                    ${i===0?`
                                        <p class="display-2 fw-bold">
                                            ${weatherData.current.temp_c} &deg;C
                                        </p>
                                        <img src=${weatherData.current.condition.icon} alt=${weatherData.current.condition.text}>
                                        `:`
                                        <img src=${weatherData.forecast.forecastday[i].day.condition.icon} alt = ${weatherData.forecast.forecastday[i].day.condition.text}>
                                        <p>${weatherData.forecast.forecastday[i].day.maxtemp_c}</p>
                                        <p>${weatherData.forecast.forecastday[i].day.mintemp_c}</p>
                                        `}
                                </div>
                                <p class="text-center fs-3">
                                    ${i === 0 ? `
                                        <p>${weatherData.current.condition.text}</p>
                                        
                                        `: `
                                        <p>${weatherData.forecast.forecastday[i].day.condition.text}</p>`}
                                </p>
                            </div>

                                ${i===0 ? `

                                    <div class="d-flex justify-content-between align-items-center py-2">
                                    <span>
                                        <i class="fa-solid fa-umbrella"></i>
                                        ${weatherData.forecast.forecastday[0].day.daily_will_it_rain}%
                                    </span>
                                    <span>
                                        <i class="fa-solid fa-wind"></i>
                                        ${weatherData.forecast.forecastday[0].day.maxwind_kph} KM/H
                                    </span>
                                    <span>
                                        <i class="fa-solid fa-compass"></i>
                                        
                                            ${weatherData.current.wind_dir}
                                    </span>
                                </div>

                                    `:``}

                        </div>
                    </div>
        `;
    };
    rowData.innerHTML=cartona;
}
let getWeatherData = async (city='sohag')=>{
    if(city.length === 0 )getWeatherData();
    if(city.length<3) return;
    try {
            let response = await fetch(`${baseURL}${endPoint}?key=${APIKey}&q=${city}&days=3`);
            if(!response.ok){ //ERROR HANDLING
                switch (response.status){
                    case 400:
                        throw new Error("Bad Request: The request was invalid or cannot be served.");
                    case 404:
                        throw new Error("Not Found: The requested resource could not be found.");
                    case 500:
                        throw new Error("Internal Server Error: An error occurred on the server.");
                    default:
                        throw new Error("An unexpected error occurred.");
                }
            }
            //forecast.forecastday
            response = await response.json();
            weatherData = response;
        
        
            
            displayWeatherData(weatherData.forecast.forecastday)
            
            
            
    } catch (error) {
        console.log(error);
    }
        
}
getWeatherData()


searchInput.addEventListener("input",(e)=>{
    getWeatherData(e.target.value);
    
})