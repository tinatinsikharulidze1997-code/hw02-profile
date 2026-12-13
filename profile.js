// profile.js - ჩემი პროფილის ბარათი

const firstName = "Nino";
const homeCity = "Tbilisi";
let currentAge = 20;
let sessionsDone = 1;
const isStudent = true;

// ვცვლით let ცვლადის მნიშვნელობას
sessionsDone = sessionsDone + 1;

// ვბეჭდავთ ბარათს template literal-ით
console.log(`Hi, I am ${firstName} from ${homeCity}.`);
console.log(`I am ${currentAge} years old and I have completed ${sessionsDone} sessions.`);
console.log(`Student status: ${isStudent}`);

// ვბეჭდავთ სამი ცვლადის ტიპს
console.log(typeof firstName);
console.log(typeof currentAge);
console.log(typeof isStudent);
