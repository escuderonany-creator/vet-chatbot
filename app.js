// System state (daily schedule)
const state = {
  monday: {
    minutes: 0,
    dogs: 0
  }
};

// Function to check availability
function checkAvailability(day, animalType) {
  let timeNeeded = animalType === "dog" ? 30 : 15;

  // Rule 1: max 240 minutes per day
  if (state[day].minutes + timeNeeded > 240) {
    return "Not available: no time left ⛔";
  }

  // Rule 2: max 2 dogs per day
  if (animalType === "dog" && state[day].dogs >= 2) {
    return "Not available: max dogs reached 🐶⛔";
  }

  return "Available ✅";
}

// Function to book appointment
function book(day, animalType) {
  let result = checkAvailability(day, animalType);

  if (result.includes("Not")) return result;

  let timeNeeded = animalType === "dog" ? 30 : 15;

  state[day].minutes += timeNeeded;

  if (animalType === "dog") {
    state[day].dogs += 1;
  }

  return `Booked for ${day} 🐾`;
}

// =====================
// TESTS (to see output)
// =====================

console.log(book("monday", "dog"));
console.log(book("monday", "dog"));
console.log(book("monday", "dog")); // should fail

console.log(book("monday", "cat"));
console.log(book("monday", "cat"));