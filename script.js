function f1() {
    let a = parseInt(document.getElementById("inp1").value);
    let b = document.getElementById("sel1").value;

    let sum11 = a * 300;
    let sum1 = sum11;

    // Студенческая скидка 20%
    if (b === "Студенческий") {
        sum1 = sum1 * 0.8;
    }
    
        if (b === "Обычный") {
        sum1 = sum1;
    }
    // Дополнительная скидка 10%, если посещений больше 15
    if (a > 15) {
        sum1 = sum1 * 0.9;
    }

    document.getElementById("res1").innerHTML = sum1;
}
// <p style="color:${filtered[i].color}">${filtered[i].color}</p>