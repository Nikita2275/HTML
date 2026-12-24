let n = Number(prompt("Сколько строк?"))
let m = Number(prompt("Сколько столбцов?"))

const table = document.createElement("table")
const tbody = document.createElement("tbody")

for (let i = 1; i<=n; i++){
    const tr = document.createElement("tr")
    for (let j = 1; j<=m; j++){
        const td = document.createElement("td")
        const text = document.createTextNode(i * i + j * j)
        td.appendChild(text)
        tr.appendChild(td)
    }
    tbody.appendChild(tr)
}

table.appendChild(tbody)
table.setAttribute("border", "1");
table.style.borderCollapse = "collapse"
document.body.appendChild(table)