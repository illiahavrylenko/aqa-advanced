
// Завдання 3. Накопичення суми (while)

let sum = 0;
let number = 1;
let count = 0;

while (sum <= 100) {
    sum += number;
    count++;
    number++;
}

console.log("Загальна сума:", sum);
console.log("Кількість доданих чисел:", count);
