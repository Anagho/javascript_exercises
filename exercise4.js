// No 16
const character = 'A';
// A, B, C, d, e, f, ... z
if (character >= 'A' && character <= 'Z') {
  console.log("Character is an uppercase letter");
} else if (character >= 'a' && character <= 'z') {
  console.log("Character is a lowercase letter");
} else {
  console.log("Character is not a letter");
  // '1' to '9', '0' - is not a letter
}

// No 17
const age = 25;
const hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("You are eligible to drive");
} else {
  console.log("You are not eligible to drive");
}

// No 18
const totalAmount = 1000;
const isMember = true;
let discount = 0;

// 20% discount for members
// 5% discount for non-members
discount = isMember ? totalAmount * 0.2 : totalAmount * 0.05;

const finalAmount = totalAmount - discount;
console.log(`Final Amount after discount: ${finalAmount}`);

// No 19
const number = 15;
let result = [];

// print all numbers from 1 to 15 that are divisible by 3
for (let i = 1; i <= number; i++) {
  if (i % 3 === 0) {
    result.push(i);
  }
}
console.log(`Numbers divisible by 3 from 1 to ${number}: ${result.join(', ')}`);

// No 20
const hours = 14;
let greeting = "";

if (hours < 12) {
  greeting = "Good Morning";
} else if (hours < 18) {
  greeting = "Good Afternoon";
} else if (hours < 21) {
  greeting = "Good Evening";
} else if (hours <= 24) {
  greeting = "Good Night";
} else {
  greeting = "Invalid Time";
  return;
}

console.log(`Time is ${hours}:00 - ${greeting}`);