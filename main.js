let banana = Number(prompt('Сколько бананов вам надо?'));

if (banana === 1) {
    alert("1 banana");
} else {
    alert(banana + " Bananas");
}


let sum = Number(prompt('Введите число'));
let i = 0;
let total = 0;

while (i < sum) { 
    if (i % 2 === 0) {
        total += i;
    }
    i++;
}
console.log(`Сумма всех чётных чисел ${sum} равна: ${total}`);
alert(`если что высчит сумы в консоле. А так сумма от ${sum} равна: ${total}`)


let number = Number(prompt("Введите число"));
let stepen = Number(prompt("Введите степень"));

let tot = 1; // начальное значение для умножения

for (let i = 0; i < stepen; i++) {
    tot *= number;
}

alert(`Результат: ${tot}`);
