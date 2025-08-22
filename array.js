// 1. Create & Convert

// Array.from() - from iterable or string

console.log(Array.from("GOBI"));

// Array.of() – from arguments

console.log(Array.of(1, 2, 3));

// concat() – merge arrays

console.log([1, 2].concat([3, 4]));

// fill() – fill with a value

console.log(new Array(3).fill("Gobi"));

// 2. Add / Remove Elements

let arr = [1, 2, 3];

// push() – add to end
arr.push(4);
console.log(arr);

// pop() – remove from end
arr.pop();
console.log(arr);

// unshift() – add to start
arr.unshift(0);
console.log(arr);

// shift() – remove from start
arr.shift();
console.log(arr);

// splice() – add/remove at index
arr.splice(0, 1, 99); //// remove 1 element at index 1, insert 99

console.log(arr);

// 3. Search

let nums = [1, 2, 3, 2, 4];

console.log(nums.indexOf(2));
console.log(nums.lastIndexOf(2));
3;
console.log(nums.includes(3));
console.log(nums.find((x) => x > 2));
console.log(nums.findIndex((x) => x > 1));

//4. Iterate / Transform

// forEach() – loop
let numbers = [1, 2, 3, 4];
numbers.forEach((n) => console.log(n * 2));

// map() – transform
let doubled = numbers.map((n) => n * 2);
console.log(doubled);

// filter() – match condition
let evens = numbers.filter((n) => n % 2 === 0);
console.log(evens);

// reduce() – accumulate
let sum = numbers.reduce((acc, cur) => acc + cur, 0);
console.log(sum);

// reduceRight() – right to left
let concatRight = ["a", "b", "c"].reduceRight((a, b) => a + b);
console.log(concatRight);

// some() – at least one matches
console.log(numbers.some((n) => n > 3));

// every() – all match
console.log(numbers.every((n) => n > 0));

// 5. Sort & Reverse

let fruits = ["banana", "apple", "cherry"];
fruits.sort();
console.log(fruits); // ["apple", "banana", "cherry"]

let nums2 = [4, 1, 3, 2];
nums2.sort((a, b) => a - b);
console.log(nums2); // [1, 2, 3, 4]

nums2.reverse();
console.log(nums2); // [4, 3, 2, 1]

//6. Join & Split
let arr2 = ["Gobi", "RG"];
console.log(arr2.join(" "));

let joined = arr2.toString();
console.log(joined);

//7. Copy & Slice
let a = [1, 2, 3, 4];

// slice() – copy part
console.log(a.slice(1, 3)); // [2, 3]

// copyWithin() – copy inside
let b = [1, 2, 3, 4, 5];
b.copyWithin(0, 3); // copy from index 3 to start
console.log(b); // [4, 5, 3, 4, 5]

// 8. Extra Methods

let letters = ["a", "b", "c"];

console.log(letters.keys().next().value);

console.log([...letters.keys()]);

console.log([...letters.values()]);

console.log([...letters.entries()]);
