const biomas = [
    { name: "Océanos y mares", file: "BIOMAS/Oceanos.html" },
    { name: "Sabana", file: "Biomas/Sabana.html" },
    { name: "Tundra", file: "Biomas/Tundra.html" },
    { name: "Bosque nublado", file: "Biomas/BosqueNublado.html" },
    { name: "Bosque templado", file: "Biomas/BosqueTemplado.html" },
    { name: "Matorrales", file: "Biomas/Matorrales.html" },
    { name: "Selva húmeda", file: "Biomas/SelvaHumeda.html" },
    { name: "Selva seca", file: "Biomas/SelvaSeca.html" },
    { name: "Taiga", file: "Biomas/Taiga.html" },
    { name: "Desierto", file: "Biomas/Desierto.html" }
];

const input = document.getElementById("searchInput");
const list = document.getElementById("resultsList");

input.addEventListener("input", () => {
    const text = input.value.toLowerCase();

    if (text === "") {
        list.style.display = "none";
        list.innerHTML = "";
        return;
    }

    const filtered = biomas.filter(b => b.name.toLowerCase().includes(text));

    list.innerHTML = "";
    list.style.display = "block";

    filtered.forEach(bioma => {
        const li = document.createElement("li");
        li.textContent = bioma.name;

        li.addEventListener("click", () => {
            window.location.href = bioma.file;
        });

        list.appendChild(li);
    });
});
