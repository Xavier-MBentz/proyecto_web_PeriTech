const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

function abrirModal(e) {
    e.preventDefault();
    document.getElementById("modal").style.display = "block";
}
function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}
