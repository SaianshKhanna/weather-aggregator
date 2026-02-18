function getWeather() {
  var city = document.getElementById("city").value.trim();
  var apiKey = "604d35493ca14f2199f00850251610"; 
  var url = "https://api.weatherapi.com/v1/forecast.json?key=" + apiKey + "&q=" + city + "&days=7";

  document.getElementById("result").innerHTML = "Loading...";

  fetch(url)
    .then(function(response) {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(function(data) {
      var returnedCity = data.location.name.toLowerCase();
      var inputCity = city.toLowerCase();

      // prints if the user entered name is not exactly the same
      if (returnedCity !== inputCity) {
        document.getElementById("result").innerHTML =
          "<p> Did you mean: <b>" + data.location.name + "</b>?</p>";
        return; // stops here
      }

      var current = data.current.temp_c;
      var temps = [];
      for (var i = 0; i < data.forecast.forecastday.length; i++) {
        temps.push(data.forecast.forecastday[i].day.avgtemp_c);
      }

      var sum = 0;
      for (var i = 0; i < temps.length; i++) {
        sum += temps[i];
      }
      var avgTemp = (sum / temps.length).toFixed(1);
      var maxTemp = Math.max(...temps);
      var minTemp = Math.min(...temps);
      var icon = data.current.condition.icon;

      document.getElementById("result").innerHTML =
        "<h3>" + data.location.name + ", " + data.location.country + "</h3>" +
        "<img src='https:" + icon + "'><br>" +
        "<p><b>Current Temp:</b> " + current + "°C</p>" +
        "<p><b>Weekly Average:</b> " + avgTemp + "°C</p>" +
        "<p><b>Highest:</b> " + maxTemp + "°C</p>" +
        "<p><b>Lowest:</b> " + minTemp + "°C</p>";
    })
    .catch(function(error) {
      document.getElementById("result").innerHTML = "<p style='color:red;'>" + error.message + "</p>";
    });
}
