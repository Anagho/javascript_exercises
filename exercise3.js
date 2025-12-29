// No 11
const marks = 85;
if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 80) {
  console.log("Grade: B");
} else if (marks >= 70) {
  console.log("Grade: C");
} else if (marks >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

// No 12
const length = 5;
const width = 10;
const area = length * width;
const perimeter = 2 * (length + width);

console.log(`Area: ${area}`);
console.log(`Perimeter: ${perimeter}`);

// No 13
const year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(`${year} is a leap year`);
} else {
  console.log(`${year} is not a leap year`);
}
// year % 100 !== 0 to exclude century years not divisible by 400

// No 14
const number = 47;
if (number % 5 === 0 && number % 3 === 0) {
  console.log("Number is divisible by both 3 and 5");
} else if (number % 3 === 0) {
  console.log("Number is divisible by 3");
} else if (number % 5 === 0) {
  console.log("Number is divisible by 5");
} else {
  console.log("Number is not divisible by 3 or 5");
}

// No 15
const subject1 = 78;
const subject2 = 85;
const subject3 = 92;
const average = (subject1 + subject2 + subject3) / 3;
if (average >= 90) {
  console.log("Excellent");
} else if (average >= 75) {
  console.log("Good");
} else if (average >= 60) {
  console.log("Average");
} else {
  console.log("Needs Improvement");
}