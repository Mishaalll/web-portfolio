const hobiji = ["Programmēšana", "Šahs", "Ceļošana", "Mūzika", "Sports"];

for (let i = 0; i < hobiji.length; i++) {
    console.log(i, hobiji[i]);
}

const saraksts = document.getElementById("saraksts");

function zimetSarakstu() {
    saraksts.innerHTML = "";

    for (let i = 0; i < hobiji.length; i++) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = hobiji[i];

        const dzestPoga = document.createElement("button");
        dzestPoga.type = "button";
        dzestPoga.textContent = "Dzēst";
        dzestPoga.addEventListener("click", function () {
            hobiji.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(span);
        li.appendChild(dzestPoga);
        saraksts.appendChild(li);
    }
}

zimetSarakstu();
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti hobiju!";
        return;
    }

    zina.textContent = "";
    hobiji.push(teksts);
    zimetSarakstu();

    ievade.value = "";
    ievade.focus();

    console.log("Hobiji: " + hobiji.length);
});