async function getCountries() {
  const res = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags");
  const data = await res.json();
  console.log(data);
  renderCountries(data);
}
getCountries();
function renderCountries(countries) {
  container.innerHTML = "";

  countries.forEach(country => {
    const div = document.createElement("div");
    div.style.border = "1px solid #ddd";
    div.style.borderRadius = "8px";
    div.style.padding = "12px";
    div.style.textAlign = "center";
    div.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
    div.style.backgroundColor = "#fff";
    div.innerHTML = `
      <img src="${country.flags.png}" width="100">
      <h3>${country.name.common}</h3>
    `;
    container.appendChild(div);
  });
}
const container = document.createElement("div");
container.style.display = "grid";       
container.style.gridTemplateColumns = "repeat(4, 1fr)";
container.style.gap = "20px";          
document.body.appendChild(container); 
