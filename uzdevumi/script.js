let uzdevumi = [
    { teksts: "Izpildīt mājasdarbu", izdarits: false },
    { teksts: "Apmeklēt treniņu", izdarits: true },
    { teksts: "Izlasīt nodaļu", izdarits: false }
];

const saglabatie = localStorage.getItem("n13-uzdevumi");
if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

console.log(uzdevumi.length);
console.log(uzdevumi[0]);
console.log(uzdevumi[0].teksts);
console.log(uzdevumi[1].izdarits);

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");

function zimetSarakstu() {
    saraksts.innerHTML = "";
    let izdaritiSkaits = 0;

    for (let i = 0; i < uzdevumi.length; i++) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = uzdevumi[i].teksts;
        li.appendChild(span);

        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izdaritiSkaits++;
        }

        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });

        const dzestPoga = document.createElement("button");
        dzestPoga.type = "button";
        dzestPoga.textContent = "Dzēst";
        dzestPoga.addEventListener("click", function (event) {
            event.stopPropagation();
            uzdevumi.splice(i, 1);
            zimetSarakstu();
        });
        li.appendChild(dzestPoga);

        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length + ", izdarīti: " + izdaritiSkaits;
    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}

zimetSarakstu();

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }

    zina.textContent = "";
    uzdevumi.push({ teksts: teksts, izdarits: false });
    zimetSarakstu();

    ievade.value = "";
    ievade.focus();
});