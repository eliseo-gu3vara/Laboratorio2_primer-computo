// 1. Ciclo Infinito de 5 Colores (onclick)
const c1 = document.querySelector("#card1");
const colores = ["#a2d2ff", "#ffafcc", "#ffc8dd", "#bde0fe", "#cdb4db"];
let indice = 0;

c1.addEventListener("click", () => {
    indice = (indice + 1) % colores.length; // Ciclo infinito entre los 5 colores
    c1.style.backgroundColor = colores[indice];
    c1.querySelector("p").innerText = "Color actual: " + (indice + 1);
});

// 2. Doble Clic (ondblclick)
const c2 = document.querySelector("#card2");
c2.addEventListener("dblclick", () => {
    c2.style.transform = "scale(1.1)";
    setTimeout(() => c2.style.transform = "scale(1)", 500);
});

// 3. Mouse Over y Out (Restauración de estado)
const c3 = document.querySelector("#card3");
const colorOriginal3 = "#ffc8dd";
c3.addEventListener("mouseover", () => {
    c3.style.backgroundColor = "#ffffff";
    c3.querySelector("p").innerText = "¡pongame 10 :(";
});
c3.addEventListener("mouseout", () => {
    c3.style.backgroundColor = colorOriginal3;
    c3.querySelector("p").innerText = "Pasa el mouse por aquí";
});

// 4. Cambio de Input (onchange)
const input4 = document.querySelector("#inputEvent");
input4.addEventListener("change", () => {
    alert("Has escrito: " + input4.value);
});

// 5. Presionar y Soltar (mousedown / mouseup)
const c5 = document.querySelector("#card5");
c5.addEventListener("mousedown", () => {
    c5.style.boxShadow = "inset 0 0 20px rgba(0,0,0,0.5)";
    c5.querySelector("p").innerText = "¡Lo mantienes presionado!";
});
c5.addEventListener("mouseup", () => {
    c5.style.boxShadow = "none";
    c5.querySelector("p").innerText = "¡presiona de nuevo!";
});

// 6. Clic Derecho (oncontextmenu)
document.querySelector("#card6").addEventListener("contextmenu", (e) => {
    e.preventDefault();
    alert("Has activado el menú personalizado con clic derecho.");
});

// 7. Copiar Texto (oncopy)
document.querySelector("#card7").addEventListener("copy", () => {
    alert("se copio el texto");
});

// 8. Rueda del Mouse (onwheel)
const c8 = document.querySelector("#card8");
c8.addEventListener("wheel", () => {
    c8.style.borderRadius = "50%";
    c8.querySelector("p").innerText = "¡Se volvió un círculo!";
    setTimeout(() => {
        c8.style.borderRadius = "10px";
        c8.querySelector("p").innerText = "Usa la rueda del mouse";
    }, 1000);
});