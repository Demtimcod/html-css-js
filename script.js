const url = "https://abror.madura.dev/api/profile";
const jsonElement = document.getElementById("json");
const predua = document.createElement("pre");
const root = document.getElementById("root");

const feacthData = fetch(url)
  .then((response) => response.json())
  .then((data) => {
    jsonElement.textContent = JSON.stringify(data, null, 2);
    predua.textContent = JSON.stringify(data.rateLimit.remaining, null, 2);
    predua.classList.add("style");
    predua.style.color = "red";
    predua.style.fontSize = "20px";
    predua.style.fontWeight = "bold";
    predua.style.textAlign = "center";
    root.appendChild(predua);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
