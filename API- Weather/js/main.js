//The user will enter a cocktail. Get a cocktail name, photo, and instructions and place them in the DOM

document.querySelector('button').addEventListener('click', fetchWeather)



function fetchWeather(){
  let city = document.querySelector("input").value;
  fetch(`http://api.weatherstack.com/current?access_key=88ea0292dd148b089a6be77f59c247dc&query=${city}`)
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data)
      document.querySelector('h2').innerText = data.request.query
      document.querySelector('img').src = data.current.weather_icons
      document.querySelector('h3').innerText = data.current.weather_descriptions
    })
    .catch(err => {
        console.log(`error ${err}`)
    });
}
