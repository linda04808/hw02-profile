//my profile card
const firstName = "Linda";
const cityName = "Tbilisi";
let currentAge = 25;
let sessionsDone = 1;
const isStudent = true;
sessionsDone = sessionsDone + 1;

console.log(`Hi, I am ${firstName}, a student from ${cityName}. I am ${currentAge} years old and have completed ${sessionsDone} sessions.`);
console.log(`Is ${firstName} a student? ${isStudent}`); 

console.log(typeof firstName); // string
console.log(typeof cityName); // string
console.log(typeof currentAge); // number
console.log(typeof sessionsDone); // number
console.log(typeof isStudent); // boolean
