// It's My personal card.

// Personal information
const firstName = "Giorgi";
const lastName = "Vashakidze";
const homeCity = "Kutaisi";

// Changeable information
let age = 31;
let sessionsDone = 2;

// Boolean information
const isStudent = true;

// Update completed sessions
sessionsDone += 1;

// Display profile card
console.log(`
===== MY PROFILE =====
First Name: ${firstName}
Last Name: ${lastName}
City: ${homeCity}
Age: ${age}
Sessions Done: ${sessionsDone}
Is Student: ${isStudent}
======================
`);

// Display variable types
console.log("Type of firstName:", typeof firstName);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);