function mostrarMensaje(){
  alert("✨ Gracias por visitar mi página ✨");
}

// Animación al hacer scroll
const secciones = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  secciones.forEach(sec => {

    const top = window.scrollY;
    const offset = sec.offsetTop - 300;

    if(top >= offset){

      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }

  });

});

// Estado inicial
secciones.forEach(sec => {

  sec.style.opacity = "0";
  sec.style.transform = "translateY(50px)";
  sec.style.transition = "1s";

});