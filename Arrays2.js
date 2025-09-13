let firstArray = Array(7).fill("Hello");
console.log(firstArray);

firstArray.fill("Hi",2, 3);
firstArray.fill("Hi",5, 6);
console.log(firstArray);

let secondArray = Array(5);
for (let index = 0; index < secondArray.length; index++) {
    secondArray[index]= index * 10;
    
}
console.log(secondArray);