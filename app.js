const API_KEY = "44af49ac441e7dbddd18c2cbec4072f5";

const city = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

axios.get(url)

.then(function(response){

const data = response.data;

console.log(data);

displayWeather(data);

})

.catch(function(error){

console.log("Error:", error);

});


function displayWeather(data){

document.getElementById("city").innerText = data.name;

document.getElementById("temp").innerText = data.main.temp + " °C";

document.getElementById("description").innerText = data.weather[0].description;

const icon = data.weather[0].icon;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

}
