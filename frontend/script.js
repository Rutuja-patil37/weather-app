async function getWeather() {
  const city = document.getElementById("city").value;

  const res = await fetch(`http://localhost:5000/weather/${city}`);
  const data = await res.json();

  document.getElementById("result").innerText =
    JSON.stringify(data, null, 2);
}
