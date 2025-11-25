// async function getWeather() {
//     let cityName = document.getElementById("city").value;
//     let result = document.getElementById("result");
    
//     if (cityName === "") {
//         result.innerHTML = "Please enter a city!";
//         return;
//     }

//     // let apiKey = "7d500ff83c04a55730f7995f8ad98f89";
//     let url = 'https://dog.ceo/api/breeds/image/random'

//     await fetch(url)
//         .then((resonse) => resonse.json())
//         .then((data) => {
//             console.table(data);
//             result.innerHTML = `<img src='${data.message}' style='width: 100%;border: 1px solid red;'>`
//         })
//         .catch((err) => { console.error(err) });
// }
async function getWeather() {
    let cityName = document.getElementById("city").value;
    let result = document.getElementById("result");    
    if (cityName === "") {
        result.innerHTML = "Please enter a city!";
        return;
    }

     let apiKey = "7d500ff83c04a55730f7995f8ad98f89";
    // let url = 'https://dog.ceo/api/breeds/image/random'
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;
       
    await fetch(url)
        .then((resonse) => resonse.json())
        .then((data) => {
            // console.log(data);
            // console.log("Humidity: " + data.main.humidity + "\nTemparature: " + data.main.temp);
            let celcius = (parseFloat(data.main.temp) - 32) * 5 / 9;
            celcius = celcius.toFixed(2)
            result.innerHTML = `<h3>Humidity: ${data.main.humidity}<br>Temperature: ${data.main.temp}° F = ${celcius}° C </h3>`
         })
         .catch((err) => { console.error(err) });
 }