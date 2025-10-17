// Task 1: Creating the Player Object
let player = {
  health: 100,
  mana: 50,
  level: 1
};

console.log("Initial Player State:", player);

// Task 2: Function to Take Damage
function takeDamage(damage) {
  player.health -= damage; // health kam karo
  if (player.health <= 0) {
    console.log("Game Over!");
    player.health = 0; // health negative na jaye
  } else {
    console.log(`Player took ${damage} damage.`);
  }
}

// Task 3: Function to Cast Spell
function castSpell(manaCost) {
  if (player.mana >= manaCost) {
    player.mana -= manaCost; // mana kam karo
    console.log(`Spell cast successfully! Mana used: ${manaCost}`);
  } else {
    console.log("Not enough mana to cast that spell!");
  }
}

// Task 4: Simulating Actions
takeDamage(30);
console.log("After taking damage:", player);

castSpell(20);
console.log("After casting spell:", player);

takeDamage(80); // This should trigger Game Over
console.log("After taking heavy damage:", player);

castSpell(40); // Not enough mana example
console.log("Final Player State:", player);


// player object me health, mana, level store hai

// takeDamage() se health kam hoti hai aur agar 0 ya kam ho to “Game Over!” print hota hai 🛑

// castSpell() mana check karta hai → agar mana hai to spell cast hoti hai, warna error message ⚡