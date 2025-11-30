// 1. შექმენით რიცხვების მასივი და თითოეული რიცხვისთვის foreach ციკლით დაბეჭდეთ მათი კვადრატი.

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let squaredNumbers = numbers.map((v) => v * v);

// 2. შექმენით ხილის სახელების მასივი და foreach ციკლით დაბეჭდეთ თითოეული ხილის სახელი.

let fruits = ["apple", "pear", "banana", "grapes"];

fruits.forEach((v) => console.log(v));

// 3. მასივში არსებული რიცხვების ჯამი გამოიანგარიშეთ foreach ციკლით.
let total = 0;
numbers.forEach((v) => {
  total = total + v;
});

console.log(total);

// 4. შექმენით მასივი სტუდენტების სახელებით და foreach ციკლით დაბეჭდეთ, რომელი სტუდენტი რომელ ადგილზეა.

let names = ["Niki", "Rikardo", "James", "Bobby"];

let i = 0;
names.forEach((v) => {
  i++;
  console.log(v, i);
});

// 5. შექმენით მასივი და მასში ჩაწერეთ მთელი რიცხვები. foreach ციკლით მხოლოდ ლუწი რიცხვები დაბეჭდეთ.

numbers.forEach((v) => {
  v % 2 === 0 ? console.log(v) : console.log();
});

// 6. შექმენით რიცხვების მასივი და map მეთოდის საშუალებით მიიღეთ მათი კვადრატების ახალი მასივი.

let squaredNumbers2 = numbers.map((v) => {
  return v * v;
});

// 7. მასივში ჩაწერეთ სახელები და map მეთოდის გამოყენებით ყოველი სახელი ყველა ასოს პატარა ასოზე გადააკეთეთ.

let namesLower = names.map((v) => {
  return v.toLowerCase();
});

// 8. შექმენით რიცხვების მასივი და map მეთოდით მიიღეთ მასივი, სადაც ყველა რიცხვი 10-ზე გაიზარდა.

let numbersIncreasedBy10 = numbers.map((v) => {
  return v + 10;
});

// 9. შექმენით ობიექტების მასივი, სადაც თითოეულ ობიექტში არის სტუდენტის სახელი და ქულა. map მეთოდით მიიღეთ ახალი მასივი მხოლოდ სტუდენტების სახელებით.

let grades = [
  { name: "Niku", Grade: 5 },
  { name: "Zviadi", Grade: 6 },
  { name: "Gocha", Grade: 3 },
  { name: "Jora", Grade: 8 },
];

let students = grades.map((v) => {
  return v.name;
});

console.log(students);

// 10. შექმენით რიცხვების მასივი და map მეთოდით მიიღეთ მასივი, რომელშიც ყველა ლუწი რიცხვი გაორმაგებულია, ხოლო კენტი არ შეცვლილა.

let operated = numbers.map((v) => {
  return v % 2 === 0 ? v * 2 : v;
});

console.log(operated);

// 11. შექმენით რიცხვების მასივი და filter მეთოდით მიიღეთ მხოლოდ ლუწი რიცხვების მასივი.

let evenNumbers = numbers.filter((v) => {
  return v % 2 === 0;
});

console.log(evenNumbers);

// 12. შექმენით სახელების მასივი და filter მეთოდით მხოლოდ ის სახელები ამოიღეთ, რომლებიც 5-ზე მეტ სიმბოლოს შეიცავს.

let namesWithMoreThan5Let = names.filter((v) => {
  return v.length > 5;
});

console.log(namesWithMoreThan5Let);

// 13. შექმენით რიცხვების მასივი და filter მეთოდით მხოლოდ დადებითი რიცხვები მიიღეთ.

let numbersWithNegatives = [
  -10, -9, -8, -7, -6, -5, -4, -3, -2, 1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
];

let negatives = numbersWithNegatives.filter((v) => {
  return Math.sign(v) === -1;
});
console.log(negatives);

// 14. შექმენით ობიექტების მასივი, სადაც თითოეულ ობიექტში არის პროდუქტების სახელები და ფასები. filter მეთოდით მიიღეთ მხოლოდ ის პროდუქტები, რომელთა ფასი 100-ზე მეტია.

let products = [
  { name: "Tea", Price: 2.5 },
  { name: "Coffee", Price: 4 },
  { name: "Cocktail", Price: 6 },
  { name: "Luxury Yacht", Price: 2500000 },
];

let expensiveItems = products.filter((v) => {
  return v.Price > 100;
});

console.log(expensiveItems);

// 15. შექმენით რიცხვების მასივი და filter მეთოდით მიიღეთ ყველა რიცხვი, რომელიც 50-ს აღემატება.

let bigNumbers = [];

for (let i = 0; i < 70; i++) {
  bigNumbers.push(i);
}

let lessThan50 = bigNumbers.filter((v) => {
  return v > 50;
});

console.log(lessThan50);

// 16. დაწერეთ კოდი, რომელიც while ციკლით 1-დან 10-მდე რიცხვებს დაბეჭდავს.

let I = 0;
while (I < 10) {
  I++;
  console.log(I);
}

// 17. დაწერეთ პროგრამა, რომელიც while ციკლით მასივში არსებული რიცხვების ჯამს გამოიანგარიშებს.

let total1 = 0;
let II = 0;

while (II < numbers.length) {
  total1 += numbers[II];
  II++;
}

console.log(total1);

// 18. შექმენით ცვლადი რიცხვით 1 და while ციკლით იმატეთ 2-ით, სანამ რიცხვი არ მიაღწევს 20-ს.

let startNumber = 1;

while (startNumber < 20) {
  startNumber += 2;
}
// 19. დაწერეთ პროგრამა, რომელიც while ციკლით რიცხვებს დაბეჭდავს 20-დან 10-მდე დაღმავალი თანმიმდევრობით.

let num2 = 20;

while (num2 >= 10) {
  console.log(num2);
  num2--;
}

// 20. დაწერეთ პროგრამა, რომელიც while ციკლით მასივში ყველა ობიექტს გამოიკვლევს და თითოეული მათგანის სახელს დაბეჭდავს.

let index = 0;

while (index < products.length) {
  let values = Object.values(products[index]);
  console.log(values[0], values[1]);
  index++;
}
