//Access Control
let age;
let hasTicket;

if (age >= 16 && hasTicket) {
  console.log("Access granted");
} else {
  console.log("Access denied");
}

//Score Evaluation
function evaluateScores(scores) {
  for (let score of scores) {
    if (score >= 10) {
      console.log("Pass");
    } else {
      console.log("Fail");
    }
  }
}

//Score Average
function averageScore(scores) {
  let total = 0;
  for (let score of scores) {
    total += score;
  }
  let average = total / scores.length;
  console.log(`The average score is: ${average}`);

  if (average >= 10) {
    console.log("Pass");
  } else {
    console.log("Fail");
  }
}

//Minimum Finder
function findMinimum(numbers) {
  let min = numbers[0];
  for (let num of numbers) {
    if (num < min) {
      min = num;
    }
  }
  console.log(`The smallest number is: ${min}`);
}

//Duplicate Detector
function hasDuplicates(numbers) {
  let seen = new Set();
  for (let num of numbers) {
    if (seen.has(num)) {
      console.log("Duplicates found");
      return;
    }
    seen.add(num);
  }
  console.log("All unique");
}

// Bonus: Palindrome Check
function isPalindrome(text) {
  let reversed = text.split("").reverse().join("");
  if (text === reversed) {
    console.log("Palindrome!");
  } else {
    console.log("Not a palindrome");
  }
}

// Bonus: Array Sort
function sortArray(numbers) {
  let sorted = numbers.slice().sort((a, b) => a - b);
  console.log("Sorted array:", sorted);
}
