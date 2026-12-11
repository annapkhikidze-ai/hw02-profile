// profile.js - მოკლე პროფილის ბარათის დაბეჭდვა და მონაცემთა ტიპების შემოწმება
const firstName = "Ana";
const birthCity = "Tbilisi";
let age = 36;
let sessionsDone = 1;
let isStudying = true;

console.log(`=== Profile Card ===
Name: ${firstName}
City: ${birthCity}
Age: ${age}
Sessions Done: ${sessionsDone}
Is Studying: ${isStudying}`);

sessionsDone = sessionsDone + 1;

console.log(`--- Updated Profile ---
Name: ${firstName}
City: ${birthCity}
Age: ${age}
Sessions Done: ${sessionsDone}
Is Studying: ${isStudying}`);

console.log(`typeof -> firstName: ${typeof firstName}, age: ${typeof age}, isStudying: ${typeof isStudying}`);
