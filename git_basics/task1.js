
// Гра «Битва з монстром»

// Об'єкт гравця
const player = {
    name: "Герой",
    health: 100,
    attack: 20
};

// Об'єкт монстра
const monster = {
    name: "Гоблін",
    health: 80,
    attack: 15
};

// Масив предметів гравця
const inventory = ["Меч", "Щит", "Зілля здоров'я"];

// Функція атаки гравця
function attack() {
    console.log(player.name + " атакує монстра!");
    monster.health -= player.attack;

    if (monster.health < 0) {
        monster.health = 0;
    }

    console.log("Здоров'я монстра: " + monster.health + " HP");
}

// Функція атаки монстра
function monsterAttack() {
    console.log(monster.name + " атакує героя!");
    player.health -= monster.attack;

    if (player.health < 0) {
        player.health = 0;
    }

    console.log("Здоров'я героя: " + player.health + " HP");
}

// Функція відображення стану
function showStatus() {
    console.log("\n--- Поточний стан ---");
    console.log(player.name + ": " + player.health + " HP");
    console.log(monster.name + ": " + monster.health + " HP");
}

// Початок гри
console.log('Гра «Битва з монстром»');

console.log("\nГравець: " + player.name);
console.log("Здоров'я: " + player.health + " HP");

console.log("\nМонстр: " + monster.name);
console.log("Здоров'я: " + monster.health + " HP");

console.log("\nІнвентар гравця:");
console.log(inventory);

// Цикл битви
let round = 1;

while (player.health > 0 && monster.health > 0) {
    console.log("\n=== Раунд " + round + " ===");

    attack();

    // Перевірка, чи переміг гравець
    if (monster.health <= 0) {
        break;
    }

    monsterAttack();

    showStatus();

    round++;
}

// Результат гри
console.log("\n=== КІНЕЦЬ ГРИ ===");

if (player.health > 0 && monster.health <= 0) {
    console.log("🏆 Перемога!");
    console.log(player.name + " переміг монстра!");
} else {
    console.log("Поразка!");
    console.log(monster.name + " переміг героя!");
}
