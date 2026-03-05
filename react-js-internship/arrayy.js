// Create array
const fruits = ["Apple","Mango","Orange"]

console.log(fruits)
console.log(fruits[0])
console.log(fruits[2])

// Add element
fruits.push("Banana")

console.log(fruits)

// Loop through array
for(let i=0;i<fruits.length;i++){
  console.log(fruits[i])
}



// Array methods

// map()

// Transforms data.


// const numbers = [1,2,3,4]

// const doubled = numbers.map(num => num * 2)

// console.log(doubled)







// filter()

// Select specific values.


// const numbers = [1,2,3,4,5,6]

// const even = numbers.filter(num => num % 2 === 0)

// console.log(even)





// reduce()

// Combine values.


const numbers = [1,2,3,4]

const sum = numbers.reduce((total,num) => total + num,0)

console.log(sum)