function calculateIrrigation() {

  const crop = document.getElementById("crop").value;
  const soil = document.getElementById("soil").value;
  const weather = document.getElementById("weather").value;
  const area = Number(document.getElementById("area").value);
  const result = document.getElementById("result");

  if (crop === "" || soil === "" || weather === "" || area <= 0) {
    result.innerHTML = "❌ Please fill all details correctly";
    return;
  }

  // Base water requirement (mm per acre)
  let water = 0;
  let frequency = "";

  // Crop based
  if (crop === "wheat") water = 450;
  if (crop === "rice") water = 1200;
  if (crop === "maize") water = 500;
  if (crop === "sugarcane") water = 1500;
  if (crop === "cotton") water = 700;
  if (crop === "vegetables") water = 600;
  if (crop === "fruits") water = 800;
  if (crop === "pulses") water = 400;
  if (crop === "oilseeds") water = 500;
  if (crop === "millets") water = 550;
  if (crop === "tea") water = 1000;
  if (crop === "coffee") water = 900;
  if (crop === "tobacco") water = 650;
  if (crop === "sugarbeet") water = 1100;
    if (crop === "potatoes") water = 750;

  // Soil adjustment
  if (soil === "sandy") water *= 1.2;
  if (soil === "clay") water *= 0.9;
  if (soil === "Alluvial") water *= 1.0;
  if (soil === "peaty & Marshy") water *= 0.95;
  if (soil === "Black & Regur") water *= 0.9;
  if (soil === "Red & Yellow") water *= 1.1;
  if (soil === "Saline & Alkaline") water *= 1.15;
  if (soil === "Loamy") water *= 1.0;
  if (soil === "Chalky") water *= 1.05;
  if (soil === "Laterite") water *= 1.1;
  if (soil === "Arid") water *= 1.2;
  if (soil === "Forest") water *= 0.9;
  if (soil === "Mountainous") water *= 1.15;
  if (soil === "silty") water *= 1.0;

  // Weather adjustment
  if (weather === "hot") water *= 1.2;
  if (weather === "cool") water *= 0.85;

  // Frequency logic
  if (soil === "sandy") frequency = "Every 5–6 days";
  else if (soil === "loamy") frequency = "Every 7–8 days";
  else if (soil === "clay") frequency = "Every 12–14 days";
  else if (soil === "Alluvial") frequency = "Every 8–9 days";
  else if (soil === "peaty & Marshy") frequency = "Every 10–11 days";
  else if (soil === "Black & Regur") frequency = "Every 12–14 days";
  else if (soil === "Red & Yellow") frequency = "Every 9–10 days";
  else if (soil === "Saline & Alkaline") frequency = "Every 8–9 days";
  else if (soil === "Chalky") frequency = "Every 9–10 days";
  else if (soil === "Laterite") frequency = "Every 10–11 days";
  else if (soil === "Arid") frequency = "Every 5–6 days";
  else if (soil === "Forest") frequency = "Every 12–14 days";
  else if (soil === "Mountainous") frequency = "Every 10–12 days";
  else if (soil === "silty") frequency = "Every 8–9 days";
  else frequency = "Every 10–12 days";

  const totalWater = Math.round(water * area);

  result.innerHTML = `
    ✅ <br>
    💧 Total Water Required: <b>${totalWater} mm</b><br>
    🔁 Irrigation Frequency: <b>${frequency}</b>
  `;
}
