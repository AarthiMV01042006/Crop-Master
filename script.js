
const form = document.getElementById("cropForm");
const cropList = document.getElementById("cropList");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("cropName").value;
    const season = document.getElementById("season").value;
    const sowing = new Date(document.getElementById("sowingDate").value);
    const harvest = new Date(document.getElementById("harvestDate").value);

    const today = new Date();
    const timeLeft = Math.ceil((harvest - today) / (1000 * 60 * 60 * 24));

    const cropHTML = `
      <div class="crop-item">
        <strong>${name}</strong> (${season})<br>
        🌱 Sowing: ${sowing.toDateString()}<br>
        🌾 Harvest: ${harvest.toDateString()}<br>
        ⏳ <strong>Days Left:</strong> ${timeLeft > 0 ? timeLeft : 'Harvested!'}
      </div>
    `;

    cropList.innerHTML += cropHTML;
    form.reset();
  });
}


const contactForm = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); 
    successMsg.style.display = "block"; 
    this.reset(); 
  });
}
