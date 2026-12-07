// JAVASCRIPT FROM BEGINNER TO ADVANCED
// Run the safe examples with: node learnjs.js
// Browser examples are defined below, but only run when you call them in a page.
// Each section is a small example: read it, change an input, and run it again.

// ---------------------------------------------------------------------------
// 1. VALUES, VARIABLES, AND TYPES
// ---------------------------------------------------------------------------

const learnerName = "Alex"; // const prevents reassignment; object contents can still change
let lessonsCompleted = 0; // let is for a binding that will be reassigned

const age = 20; // number
const isLearning = true; // boolean
const missingValue = undefined; // not assigned
const emptyValue = null; // intentionally empty
const largeInteger = 12345678901234567890n; // BigInt, written with an n suffix

console.log(`Hello, ${learnerName}!`);
console.log(typeof learnerName, typeof age, typeof isLearning);
console.log(typeof missingValue, typeof emptyValue, typeof largeInteger);
// typeof null is "object" for historical reasons; check null with value === null.

// Prefer explicit conversion to relying on surprising coercion.
const inputText = "42";
const inputNumber = Number(inputText);
console.log(inputNumber + 8); // 50, not "428"
console.log(String(123), Boolean("text"));

// ---------------------------------------------------------------------------
// 2. OPERATORS, COMPARISONS, AND CONDITIONALS
// ---------------------------------------------------------------------------

const price = 19.99;
const quantity = 3;
const total = price * quantity;
const isAffordable = total <= 100;
console.log("Order total:", total, "Affordable:", isAffordable);

lessonsCompleted += 1;
const learningStatus = lessonsCompleted >= 5 ? "experienced" : "beginner";
console.log("Status:", learningStatus);

if (age < 13) {
  console.log("Child");
} else if (age < 20) {
  console.log("Teenager");
} else {
  console.log("Adult");
}

// Switch is useful when comparing one value with several known choices.
const day = "Saturday";
switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("It's the weekend.");
    break;
  default:
    console.log("It's a weekday.");
}

// ---------------------------------------------------------------------------
// 3. LOOPS
// ---------------------------------------------------------------------------

let sumFromOneToFive = 0;
for (let number = 1; number <= 5; number += 1) {
  sumFromOneToFive += number;
}
console.log("Sum 1..5:", sumFromOneToFive);

const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log("Color:", color); // for...of reads array values
}

const person = { name: learnerName, age: age };
for (const [key, value] of Object.entries(person)) {
  console.log(`${key}: ${value}`);
}

// while loops continue until their condition becomes false.
let countdown = 3;
while (countdown > 0) {
  console.log(countdown);
  countdown -= 1;
}

// ---------------------------------------------------------------------------
// 4. FUNCTIONS, PARAMETERS, AND SCOPE
// ---------------------------------------------------------------------------

function greet(name = "friend") {
  return `Welcome, ${name}!`;
}

const square = (number) => number * number; // concise arrow function
const multiply = (left, right) => left * right;

console.log(greet(learnerName), greet());
console.log("Square:", square(5), "Product:", multiply(6, 7));

// A closure remembers variables from the scope where it was created.
function makeCounter(startAt = 0) {
  let count = startAt;
  return function next() {
    count += 1;
    return count;
  };
}

const nextCount = makeCounter(10);
console.log("Counter:", nextCount(), nextCount());

// Rest parameters collect extra arguments into an array.
function average(...values) {
  if (values.length === 0) {
    throw new Error("average needs at least one value");
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
console.log("Average:", average(2, 4, 6, 8));

// ---------------------------------------------------------------------------
// 5. ARRAYS AND COMMON ARRAY METHODS
// ---------------------------------------------------------------------------

const topics = ["variables", "conditions", "functions"];
topics.push("arrays"); // append
console.log("First topic:", topics[0]);
console.log("Last topic:", topics.at(-1));

const uppercaseTopics = topics.map((topic) => topic.toUpperCase());
const longTopics = topics.filter((topic) => topic.length > 7);
const hasFunctions = topics.includes("functions");
const topicSentence = topics.join(", ");
console.log(uppercaseTopics, longTopics, hasFunctions, topicSentence);

const numbers = [2, 4, 6, 8];
const doubled = numbers.map((number) => number * 2);
const firstLargeNumber = doubled.find((number) => number > 10);
const numberTotal = numbers.reduce((sum, number) => sum + number, 0);
console.log("Doubled:", doubled, "First > 10:", firstLargeNumber);
console.log("Total:", numberTotal);

// sort() changes its array. Provide a comparator for numeric ordering.
const unsortedNumbers = [10, 2, 30, 4];
const sortedNumbers = [...unsortedNumbers].sort((a, b) => a - b);
console.log("Sorted:", sortedNumbers, "Original:", unsortedNumbers);

// ---------------------------------------------------------------------------
// 6. OBJECTS, DESTRUCTURING, AND IMMUTABLE UPDATES
// ---------------------------------------------------------------------------

const student = {
  name: learnerName,
  completed: lessonsCompleted,
  favoriteTopic: topics[0],
  greet() {
    return `Hi, I'm ${this.name}.`;
  },
};

const { name: studentName, favoriteTopic } = student;
console.log(student.greet(), studentName, favoriteTopic);

// Spread copies enumerable properties; nested objects are still shared.
const updatedStudent = { ...student, completed: student.completed + 1 };
console.log("Updated copy:", updatedStudent.completed);

const [firstTopic, secondTopic, ...remainingTopics] = topics;
console.log(firstTopic, secondTopic, remainingTopics);

// Optional chaining and nullish coalescing help with absent data.
const profile = { contact: { email: "alex@example.test" } };
const email = profile.contact?.email ?? "No email provided";
console.log("Email:", email);

// ---------------------------------------------------------------------------
// 7. MAP, SET, AND USEFUL BUILT-INS
// ---------------------------------------------------------------------------

const uniqueTags = new Set(["math", "science", "math"]);
uniqueTags.add("web");
console.log("Unique tags:", [...uniqueTags], uniqueTags.has("science"));

const visitsByPage = new Map();
visitsByPage.set("/home", 12);
visitsByPage.set("/learn", 7);
console.log("Learn visits:", visitsByPage.get("/learn"));

const text = "JavaScript makes webpages interactive.";
console.log("Length:", text.length);
console.log("Contains JavaScript:", text.includes("JavaScript"));
console.log("Trimmed:", "  hello  ".trim());
console.log("Today:", new Date().toISOString().slice(0, 10));

// ---------------------------------------------------------------------------
// 8. ERRORS AND INPUT VALIDATION
// ---------------------------------------------------------------------------

function divide(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) {
    throw new TypeError("Both inputs must be finite numbers.");
  }
  if (denominator === 0) {
    throw new RangeError("Cannot divide by zero.");
  }
  return numerator / denominator;
}

try {
  console.log("12 / 3 =", divide(12, 3));
} catch (error) {
  console.error("Could not divide:", error.message);
}

// JSON is a text format. Parse untrusted JSON inside try/catch.
function parseJson(textValue) {
  try {
    return JSON.parse(textValue);
  } catch (error) {
    throw new Error("Invalid JSON input.", { cause: error });
  }
}
console.log("Parsed JSON:", parseJson('{"ready":true}'));

// ---------------------------------------------------------------------------
// 9. ALGORITHMS AND BIG-O
// ---------------------------------------------------------------------------

// Linear search is O(n): in the worst case, it checks every item.
function linearSearch(items, target) {
  for (let index = 0; index < items.length; index += 1) {
    if (items[index] === target) return index;
  }
  return -1;
}

// Binary search is O(log n), but requires an already sorted array.
function binarySearch(sortedItems, target) {
  let low = 0;
  let high = sortedItems.length - 1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (sortedItems[middle] === target) return middle;
    if (sortedItems[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}

// Merge sort is O(n log n); this version returns a new sorted array.
function mergeSort(items) {
  if (items.length <= 1) return [...items];
  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle));
  const right = mergeSort(items.slice(middle));
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) merged.push(left[leftIndex++]);
    else merged.push(right[rightIndex++]);
  }
  return merged.concat(left.slice(leftIndex), right.slice(rightIndex));
}

console.log("Linear search:", linearSearch(colors, "green"));
console.log("Binary search:", binarySearch([1, 3, 5, 7, 9], 7));
console.log("Merge sort:", mergeSort([8, 3, 6, 1, 5]));

// ---------------------------------------------------------------------------
// 10. RECURSION AND DYNAMIC PROGRAMMING
// ---------------------------------------------------------------------------

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("factorial expects a non-negative integer.");
  }
  if (n > 170) throw new RangeError("Result would exceed the Number range.");
  let result = 1;
  for (let value = 2; value <= n; value += 1) result *= value;
  return result;
}

// Recursion: a function solves a smaller instance of the same problem.
function recursiveSumTo(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("Use n >= 0.");
  if (n === 0) return 0; // base case stops recursion
  return n + recursiveSumTo(n - 1);
}

// Memoization caches earlier Fibonacci values to avoid repeated work.
function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("Use n >= 0.");
  const values = [0, 1];
  for (let index = 2; index <= n; index += 1) {
    values[index] = values[index - 1] + values[index - 2];
  }
  return values[n];
}

console.log("5! =", factorial(5));
console.log("Sum 1..5 =", recursiveSumTo(5));
console.log("Fibonacci(10) =", fibonacci(10));

// ---------------------------------------------------------------------------
// 11. MATHEMATICS: NUMBER THEORY AND STATISTICS
// ---------------------------------------------------------------------------

function greatestCommonDivisor(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new TypeError("GCD inputs must be integers.");
  }
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function isPrime(number) {
  if (!Number.isInteger(number) || number < 2) return false;
  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) return false;
  }
  return true;
}

function median(values) {
  if (values.length === 0) throw new RangeError("median needs data.");
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function standardDeviation(values) {
  if (values.length === 0) throw new RangeError("Data cannot be empty.");
  const meanValue = average(...values);
  const variance =
    values.reduce((sum, value) => sum + (value - meanValue) ** 2, 0) /
    values.length; // population variance
  return Math.sqrt(variance);
}

console.log("GCD(84, 30):", greatestCommonDivisor(84, 30));
console.log("Is 97 prime?", isPrime(97));
console.log("Median:", median([7, 1, 5, 3]));
console.log("Standard deviation:", standardDeviation([2, 4, 4, 4, 5, 5, 7, 9]));

// ---------------------------------------------------------------------------
// 12. MATHEMATICS: VECTORS AND MATRICES
// ---------------------------------------------------------------------------

function dotProduct(left, right) {
  if (left.length !== right.length) {
    throw new RangeError("Vectors must have the same length.");
  }
  return left.reduce((sum, value, index) => sum + value * right[index], 0);
}

function multiplyMatrices(left, right) {
  if (left.length === 0 || right.length === 0) {
    throw new RangeError("Matrices cannot be empty.");
  }
  const innerSize = left[0].length;
  if (innerSize === 0 || innerSize !== right.length) {
    throw new RangeError("Matrix dimensions do not match.");
  }
  if (left.some((row) => row.length !== innerSize)) {
    throw new RangeError("Left matrix must be rectangular.");
  }
  const columnCount = right[0].length;
  if (columnCount === 0 || right.some((row) => row.length !== columnCount)) {
    throw new RangeError("Right matrix must be rectangular.");
  }

  return left.map((row) =>
    Array.from({ length: columnCount }, (_, column) =>
      row.reduce((sum, value, index) => sum + value * right[index][column], 0),
    ),
  );
}

console.log("Dot product:", dotProduct([1, 2, 3], [4, 5, 6]));
console.log("Matrix product:", multiplyMatrices([[1, 2], [3, 4]], [[5], [6]]));

// ---------------------------------------------------------------------------
// 13. MATHEMATICS: NUMERICAL METHODS
// ---------------------------------------------------------------------------

// Bisection finds a root when f(low) and f(high) have opposite signs.
function bisectRoot(fn, low, high, tolerance = 1e-8, maxIterations = 100) {
  let lowValue = fn(low);
  const highValue = fn(high);
  if (lowValue === 0) return low;
  if (highValue === 0) return high;
  if (Math.sign(lowValue) === Math.sign(highValue)) {
    throw new RangeError("The interval must bracket a root.");
  }
  for (let iteration = 0; iteration < maxIterations; iteration += 1) {
    const middle = (low + high) / 2;
    const middleValue = fn(middle);
    if (Math.abs(middleValue) < tolerance || (high - low) / 2 < tolerance) {
      return middle;
    }
    if (Math.sign(middleValue) === Math.sign(lowValue)) {
      low = middle;
      lowValue = middleValue;
    } else {
      high = middle;
    }
  }
  throw new Error("Bisection did not converge within maxIterations.");
}

// Central difference estimates a derivative: f'(x) ≈ (f(x+h)-f(x-h))/(2h).
function derivative(fn, x, step = 1e-5) {
  if (!(step > 0)) throw new RangeError("step must be positive.");
  return (fn(x + step) - fn(x - step)) / (2 * step);
}

// Trapezoidal integration estimates the area under a curve.
function integrateTrapezoid(fn, start, end, intervals = 1000) {
  if (!Number.isInteger(intervals) || intervals < 1) {
    throw new RangeError("intervals must be a positive integer.");
  }
  const width = (end - start) / intervals;
  let area = (fn(start) + fn(end)) / 2;
  for (let index = 1; index < intervals; index += 1) {
    area += fn(start + index * width);
  }
  return area * width;
}

console.log("sqrt(2) root:", bisectRoot((x) => x * x - 2, 1, 2));
console.log("Derivative of x^2 at 3:", derivative((x) => x * x, 3));
console.log("Integral of x from 0 to 1:", integrateTrapezoid((x) => x, 0, 1));

// ---------------------------------------------------------------------------
// 14. PHYSICS: UNITS, MOTION, AND GRAVITY
// ---------------------------------------------------------------------------

const physics = Object.freeze({
  speedOfLightMetersPerSecond: 299_792_458,
  gravitationalConstant: 6.6743e-11, // m^3 kg^-1 s^-2
  boltzmannConstant: 1.380649e-23, // J K^-1
});

function celsiusToKelvin(celsius) {
  if (celsius < -273.15) throw new RangeError("Below absolute zero.");
  return celsius + 273.15;
}

function distanceAtConstantAcceleration(initialVelocity, acceleration, time) {
  if (time < 0) throw new RangeError("time cannot be negative.");
  return initialVelocity * time + 0.5 * acceleration * time ** 2;
}

function gravitationalForce(massA, massB, distance) {
  if (massA <= 0 || massB <= 0 || distance <= 0) {
    throw new RangeError("Masses and distance must be positive.");
  }
  return (
    physics.gravitationalConstant *
    massA *
    massB /
    distance ** 2
  );
}

console.log("20 C in K:", celsiusToKelvin(20));
console.log("Distance after 3s:", distanceAtConstantAcceleration(0, 9.81, 3));
console.log(
  "Earth-Moon force (approx. N):",
  gravitationalForce(5.972e24, 7.342e22, 3.844e8),
);

// ---------------------------------------------------------------------------
// 15. SCIENCE: CHEMISTRY, DECAY, AND POPULATION MODELS
// ---------------------------------------------------------------------------

// Ideal gas law: P * V = n * R * T. Units must be consistent.
function idealGasPressure(moles, volumeCubicMeters, temperatureKelvin) {
  const gasConstant = 8.314462618; // Pa m^3 mol^-1 K^-1
  if (moles < 0 || volumeCubicMeters <= 0 || temperatureKelvin < 0) {
    throw new RangeError("Use non-negative moles and temperature, positive volume.");
  }
  return (moles * gasConstant * temperatureKelvin) / volumeCubicMeters;
}

// Exponential radioactive decay: N(t) = N0 * 2^(-t / halfLife).
function remainingAfterHalfLives(initialAmount, elapsedTime, halfLife) {
  if (initialAmount < 0 || elapsedTime < 0 || halfLife <= 0) {
    throw new RangeError("Invalid decay inputs.");
  }
  return initialAmount * 2 ** (-elapsedTime / halfLife);
}

// Logistic growth is a simple population model with a carrying capacity.
function logisticPopulation(initialPopulation, growthRate, capacity, time) {
  if (initialPopulation <= 0 || capacity <= 0 || time < 0) {
    throw new RangeError("Population and capacity must be positive; time >= 0.");
  }
  const growthFactor = Math.exp(-growthRate * time);
  return capacity / (1 + ((capacity - initialPopulation) / initialPopulation) * growthFactor);
}

console.log("Ideal gas pressure (Pa):", idealGasPressure(1, 0.024, 298));
console.log("After 3 half-lives:", remainingAfterHalfLives(800, 3, 1));
console.log("Modeled population:", logisticPopulation(20, 0.4, 1000, 10));

// ---------------------------------------------------------------------------
// 16. SCIENCE: NUMERICAL SIMULATION OF A SPRING
// ---------------------------------------------------------------------------

// Euler's method updates velocity and position in small time steps.
// For accurate physical simulations, use smaller steps or better integrators.
function simulateSpring({ mass, springConstant, initialPosition, initialVelocity, dt, steps }) {
  if (mass <= 0 || springConstant <= 0 || dt <= 0 || steps < 0) {
    throw new RangeError("mass, spring constant, dt must be positive; steps >= 0.");
  }
  let position = initialPosition;
  let velocity = initialVelocity;
  const results = [{ time: 0, position, velocity }];

  for (let step = 1; step <= steps; step += 1) {
    const acceleration = (-springConstant * position) / mass;
    velocity += acceleration * dt;
    position += velocity * dt;
    results.push({ time: step * dt, position, velocity });
  }
  return results;
}

const springSamples = simulateSpring({
  mass: 1,
  springConstant: 4,
  initialPosition: 1,
  initialVelocity: 0,
  dt: 0.01,
  steps: 100,
});
console.log("Spring position after 1s:", springSamples.at(-1).position);

// ---------------------------------------------------------------------------
// 17. ASYNCHRONOUS JAVASCRIPT: PROMISES AND TIMERS
// ---------------------------------------------------------------------------

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function loadLessonMessage() {
  await wait(10);
  return "Async code can wait without blocking the whole page.";
}

// A reusable JSON fetcher. It only makes a request if you call it.
async function fetchJson(url, options = {}) {
  if (typeof fetch !== "function") {
    throw new Error("This environment does not provide fetch().");
  }
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function showAsyncExamples() {
  const message = await loadLessonMessage();
  console.log(message);
  const results = await Promise.all([
    Promise.resolve("first task"),
    Promise.resolve("second task"),
  ]);
  console.log("Concurrent results:", results);
}

// To try networking in a browser, call:
// fetchJson("https://example.com/data.json").then(console.log).catch(console.error);
// Network access depends on CORS, the URL, and the server's response.

// ---------------------------------------------------------------------------
// 18. WEB: SAFE DOM ACCESS AND EVENTS
// ---------------------------------------------------------------------------

// These functions require a browser document; call them from a webpage.
function setText(selector, textValue, root = document) {
  const element = root.querySelector(selector);
  if (!element) throw new Error(`No element matches "${selector}".`);
  element.textContent = textValue; // textContent treats the value as text
}

function attachClickCounter(button, output) {
  let count = 0;
  button.addEventListener("click", () => {
    count += 1;
    output.textContent = `Clicked ${count} times`;
  });
}

// Event delegation: one listener can handle clicks on many child buttons.
function attachListHandler(listElement) {
  listElement.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-item]");
    if (!button || !listElement.contains(button)) return;
    console.log("Selected item:", button.dataset.item);
  });
}

// ---------------------------------------------------------------------------
// 19. WEB: FORMS, STORAGE, AND CANVAS
// ---------------------------------------------------------------------------

function readContactForm(form) {
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (!name || !email.includes("@")) {
    throw new Error("Enter a name and a valid-looking email address.");
  }
  return { name, email };
}

function savePreference(key, value) {
  if (typeof localStorage === "undefined") {
    throw new Error("localStorage is only available in a browser.");
  }
  localStorage.setItem(key, JSON.stringify(value));
}

function loadPreference(key, defaultValue = null) {
  if (typeof localStorage === "undefined") {
    throw new Error("localStorage is only available in a browser.");
  }
  const storedValue = localStorage.getItem(key);
  return storedValue === null ? defaultValue : JSON.parse(storedValue);
}

function drawSineWave(canvas) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create a 2D canvas context.");
  const width = canvas.width;
  const height = canvas.height;
  context.clearRect(0, 0, width, height);
  context.beginPath();
  context.strokeStyle = "#2563eb";
  context.lineWidth = 2;

  for (let pixel = 0; pixel <= width; pixel += 1) {
    const angle = (pixel / width) * Math.PI * 4;
    const y = height / 2 - Math.sin(angle) * (height / 3);
    if (pixel === 0) context.moveTo(pixel, y);
    else context.lineTo(pixel, y);
  }
  context.stroke();
}

// Example HTML to try in a separate page:
// <button id="countButton">Click me</button>
// <output id="countOutput"></output>
// <script src="mn.js"></script>
// <script>
//   attachClickCounter(
//     document.querySelector("#countButton"),
//     document.querySelector("#countOutput")
//   );
// </script>

// ---------------------------------------------------------------------------
// 20. WEB: DATA AND SECURITY BASICS
// ---------------------------------------------------------------------------

// Prefer textContent for plain text. If HTML must be generated, escape text.
function escapeHtml(textValue) {
  return String(textValue).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderNames(listElement, names) {
  listElement.replaceChildren();
  for (const name of names) {
    const item = document.createElement("li");
    item.textContent = name; // safer than inserting user input as HTML
    listElement.append(item);
  }
}

console.log("Escaped text:", escapeHtml("<script>alert('hi')</script>"));

// ---------------------------------------------------------------------------
// 21. ADVANCED LANGUAGE: GENERATORS AND ITERATORS
// ---------------------------------------------------------------------------

function* numberRange(start, stop) {
  for (let value = start; value < stop; value += 1) {
    yield value; // pause here; continue when the next value is requested
  }
}

console.log("Generated values:", [...numberRange(3, 7)]);

// ---------------------------------------------------------------------------
// 22. ADVANCED LANGUAGE: CLASSES AND INHERITANCE
// ---------------------------------------------------------------------------

class Shape {
  area() {
    throw new Error("Subclasses should implement area().");
  }
}

class Circle extends Shape {
  #radius; // private field: inaccessible outside this class

  constructor(radius) {
    super();
    if (radius < 0) throw new RangeError("Radius cannot be negative.");
    this.#radius = radius;
  }

  area() {
    return Math.PI * this.#radius ** 2;
  }
}

console.log("Circle area:", new Circle(3).area());

// BigInt keeps integer results exact, even when they exceed Number's safe range.
function factorialBigInt(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("factorialBigInt expects a non-negative integer.");
  }
  let result = 1n;
  for (let value = 2n; value <= BigInt(n); value += 1n) {
    result *= value;
  }
  return result;
}

console.log("30! as BigInt:", factorialBigInt(30).toString());

// ---------------------------------------------------------------------------
// 23. ADVANCED LANGUAGE: FUNCTION COMPOSITION
// ---------------------------------------------------------------------------

const compose =
  (...functions) =>
  (value) =>
    functions.reduceRight((result, fn) => fn(result), value);

const addOne = (value) => value + 1;
const triple = (value) => value * 3;
console.log("Compose:", compose(triple, addOne)(4)); // triple(addOne(4))

// ---------------------------------------------------------------------------
// 24. TESTING: SMALL ASSERTIONS
// ---------------------------------------------------------------------------

function assertEqual(actual, expected, label) {
  if (!Object.is(actual, expected)) {
    throw new Error(`${label}: expected ${expected}, received ${actual}`);
  }
}

function assertApproxEqual(actual, expected, tolerance, label) {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(`${label}: expected about ${expected}, received ${actual}`);
  }
}

function runExamplesTests() {
  assertEqual(square(4), 16, "square");
  assertEqual(factorial(0), 1, "factorial base case");
  assertEqual(greatestCommonDivisor(84, 30), 6, "GCD");
  assertEqual(binarySearch([1, 3, 5, 7], 5), 2, "binary search");
  assertEqual(isPrime(1), false, "one is not prime");
  assertEqual(isPrime(97), true, "prime check");
  assertEqual(median([1, 3, 5]), 3, "median");
  assertApproxEqual(bisectRoot((x) => x * x - 4, 0, 3), 2, 1e-8, "bisection");
  assertEqual(escapeHtml("<b>"), "&lt;b&gt;", "HTML escaping");
  console.log("All example tests passed.");
}

// ---------------------------------------------------------------------------
// 25. RUNNING THIS FILE
// ---------------------------------------------------------------------------

async function runCourseExamples() {
  await showAsyncExamples();
  runExamplesTests();
  console.log("Explore a section by changing its inputs and rerunning mn.js.");
}

// Run the async lesson when used directly in Node or loaded as a browser script.
if (typeof module !== "undefined" && typeof process !== "undefined") {
  const isDirectNodeRun =
    process.argv[1] &&
    require("path").resolve(process.argv[1]) === __filename;
  if (isDirectNodeRun) {
    runCourseExamples().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
  }
} else if (typeof document !== "undefined") {
  runCourseExamples().catch((error) => console.error(error));
}
