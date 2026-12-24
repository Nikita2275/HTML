const button = document.getElementById("Rezult")

button.addEventListener("click", function(){
    let a = Number(prompt("Введите первое число"));
    let b = Number(prompt("Введите второе число"));
    let result;

    const select = document.getElementById("operation");
    const op = select.value;

    switch (op){
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = a / b; break;
    }

    const p = document.createElement("p");
    p.textContent = a + op + b + "=" + result;
    document.body.appendChild(p);
});