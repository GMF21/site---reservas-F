// Seleciona a imagem
const heroImg = document.querySelector(".hero-top-img");

// Cria modal dinamicamente
const modal = document.createElement("div");
modal.classList.add("hero-content-modal");
modal.innerHTML = `
  <span class="close-btn">&times;</span>
  <img class="modal-img">
`;
document.body.appendChild(modal);

const modalImg = modal.querySelector(".modal-img");
const closeBtn = modal.querySelector(".close-btn");

// Abrir modal ao clicar na imagem
heroImg.addEventListener("click", () => {
  modal.style.display = "flex";
  modalImg.src = heroImg.src;
});

// Fechar modal ao clicar no X
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalImg.classList.remove("zoom");
});

// Fechar modal ao clicar fora da imagem
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalImg.classList.remove("zoom");
  }
});

// Zoom ao clicar na imagem dentro do modal
modalImg.addEventListener("click", (e) => {
  e.stopPropagation();
  modalImg.classList.toggle("zoom");
});


// ================= FORMULÁRIO DE RESERVA (menu.html) =================

const form = document.getElementById("reservationForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const number = document.getElementById("number")?.value.trim(); // telemóvel opcional
    const dishes = document.querySelectorAll("input[name='dish']:checked");

    if (!name) {
      document.getElementById("message").textContent = "Insere o teu nome!";
      return;
    }

    if (dishes.length === 0) {
      document.getElementById("message").textContent = "Seleciona pelo menos um prato!";
      return;
    }

    // validação simples telemóvel (9 dígitos)
    if (number && !/^[0-9]{9}$/.test(number)) {
      document.getElementById("message").textContent = "Número inválido (9 dígitos).";
      return;
    }

    // hora Açores
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const azoresOffset = -1;
    const azoresTime = new Date(utcTime + (3600000 * azoresOffset));

    const totalMinutes = azoresTime.getHours() * 60 + azoresTime.getMinutes();
    const minTime = 8 * 60 + 30;
    const maxTime = 11 * 60 + 30;

    if (totalMinutes < minTime || totalMinutes > maxTime) {
      document.getElementById("message").textContent =
        "Reservas apenas entre 08:30 e 11:30 (hora dos Açores)";
      return;
    }

    // pratos selecionados
    let selectedDishes = [];
    dishes.forEach(d => selectedDishes.push(d.value));

    document.getElementById("message").textContent =
      `Reserva feita por ${name} (${number || "sem número"}) para: ${selectedDishes.join(", ")}`;

    // reset + voltar
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 2000);

    form.reset();
  });
}