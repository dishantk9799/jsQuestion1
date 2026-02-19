// 1.  Write a function that prints "Hello World".
function question1() {
    console.log("Hello World");
}
// question1();

// 2.  Write a function that adds two numbers and returns the result.
function question2(a, b) {
    return a + b;
}
// console.log(question2(15,20));


// 3.  Write a function that takes a name as a parameter and prints it.
function question3(name) {
    console.log(name);
}
// question3("dishant");

// 4.  Create a function that returns the square of a number.
function question4(n) {
    return n ** 2;
}
// console.log(question4(10));

// 5.  Write a function that checks if a number is even.
function question5(n) {
    if (n % 2 === 0) return "Even";
    else return "Odd"
}
// console.log(question5(11));

// 6.  Create a function that returns the last character of a string.
function question6(s) {
    return s[s.length - 1];
}
// console.log(question6("dishant"));

// 7.  Write a function that returns the first element of an array.
function question7(arr) {
    return arr[0];
}
// console.log(question7([7,4,0,0,9]));

// 8.  Write a function that returns the last element of an array.
function question8(arr) {
    return arr.at(-1);
}
// console.log(question8([7,4,0,0,9]));

// 9.  Write a function that prints all elements of an array.
function question9(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i])
    }
}
// console.log(question9([7,4,0,0,9]));

// 10. Write a function that returns the length of an array.
function question10(arr) {
    return arr.length;
}
// console.log(question10([7,4,0,0,9]));

// 11. Write a function declaration that multiplies two numbers.
function question11(a, b) {
    return a * b;
}
// console.log(question11(13,8));

// 12. Write a function expression that subtracts two numbers.
let question12 = function (a, b) {
    return a - b;
}
// console.log(question12(13,8));

// 13. Write an arrow function that converts a string to uppercase.
let question13 = (s) => {
    return s.toUpperCase();
}
// console.log(question13("dishant"));

// 14. Write an arrow function that calculates a number's cube.
let question14 = (n) => {
    return Math.pow(n, 3);
}
// console.log(question14(2));

// 15. Create a function that joins two strings and returns the result.
function question15(s1, s2) {
    return s1 + s2;
}
// console.log(question15("hello"," world"));

// 16. Write a function that takes two parameters and returns which one is
//     bigger.
function question16(a, b) {
    if (a >= b) return a;
    else return b;
}
// console.log(question16(13,8));

// 17. Write a function that takes three parameters and returns the
//     smallest number.
function question17(a, b, c) {
    if (a >= b && a >= c) return a;
    else if (b >= a && b >= c) return b;
    else return c;
}
// console.log(question17(13,8,20));

// 18. Write a function that prints any message five times (using a
//     parameter).
function question18(s) {
    for (let i = 0; i < 5; i++) {
        console.log(s);
    }
}
// console.log(question18("Found You"));

// 19. Write a function that takes an array and returns only even numbers.
function question19(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
// console.log(question19([13,8,20,9,4,2,7]));

// 20. Write a function that takes an array and returns only odd numbers.
function question20(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 != 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
// console.log(question20([13,8,20,9,4,2,7]));

// 21. Write a function that removes the first element of an array (using
//     shift).
function question21(arr) {
    arr.shift();
    return arr;
}
// console.log(question21([13,8,20,9,4,2,7]));

// 22. Write a function that adds a value to the start of an array (using
//     unshift).
function question22(arr) {
    arr.unshift(10);
    return arr;
}
// console.log(question22([13,8,20,9,4,2,7]));

// 23. Write a function that removes the last element of an array (using
//     pop).
function question23(arr) {
    arr.pop();
    return arr;
}
// console.log(question23([13,8,20,9,4,2,7]));

// 24. Write a function that adds a value to the end of an array (using
//     push).
function question24(arr) {
    arr.push(9);
    return arr;
}
// console.log(question24([13,8,20,9,4,2,7]));

// 25. Write a function that uses splice to remove 2 items from index 1.
function question25(arr) {
    arr.splice(1, 2);
    return arr;
}
// console.log(question25([13,8,20,9,4,2,7]));

// 26. Write a function that checks if a string contains the letter "a".
function question26(s) {
    return s.includes("a");
}
// console.log(question26("dishant"));

// 27. Write a function that counts vowels in a string.
function question27(s) {
    let count = 0;
    let vowels = "aeiou";
    let str = s.toLowerCase();
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
// console.log(question27("dishant"));

// 28. Write a function that reverses a string.
function question28(s) {
    let result = "";
    for (let i = s.length - 1; i >= 0; i--) {
        result += s[i];
    }
    return result;
}
// console.log(question28("dishant"));

// 29. Write a function that checks if a string is empty.
function question29(s) {
    return s.length === 0;
}
// console.log(question29("dishant"));

// 30. Write a function that returns how many spaces are in a string.
function question30(s) {
    let count = 0;
    for (let char of s) {
        if (char === " ") {
            count++;
        }
    }
    return count;
}
// console.log(question30(" dishant  "));

// 31. Write a function that returns the sum of all numbers in an array.
function question31(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
// console.log(question31([13,8,20,9,4,2,7]));

// 32. Write a function that returns the biggest number from an array.
function question32(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
// console.log(question32([13,8,20,9,4,2,7]));

// 33. Write a function that returns the smallest number from an array.
function question33(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}
// console.log(question33([13,8,20,9,4,2,7]));

// 34. Write a function that doubles each number in an array.
function question34(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * 2);
    }
    return result;
}
// console.log(question34([13,8,20,9,4,2,7]));

// 35. Write a function that removes duplicate items from an array.
function question35(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}
// console.log(question35([13,8,7,20,9,4,4,2,7]));

// 36. Write a function that takes an array and returns only positive
//     numbers.
function question36(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
// console.log(question36([-13,8,20,-9,4,2,7]));

// 37. Write a function that checks if a number is divisible by 10.
function question37(n) {
    return (n % 10 === 0);
}
// console.log(question37(5));

// 38. Write a function that prints the index of each item in an array.
function question38(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(i);
    }
}
// console.log(question38([13,8,20,9,4,2,7]));

// 39. Write a function that returns the middle element of an array.
function question39(arr) {
    let middle = Math.floor(arr.length / 2);
    return arr[middle];
}
// console.log(question39([13,8,20,9,4,2,7]));

// 40. Write a function that removes 1 element from the middle of an array
//     using splice.
function question40(arr) {
    let middle = Math.floor(arr.length / 2);
    for (let i = 0; i < arr.length; i++) {
        if (i === middle) {
            arr.splice(i, 1);
            break;
        }
    }
    return arr;
}
// console.log(question40([13,8,20,9,4,2,7]));