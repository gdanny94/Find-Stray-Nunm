function stray(numbers) {
  // given odd length arr
  //return the different num in the array
  //[1, 1, 2] ==> 2
  //check each num
  //find the odd one out. 
  //
  let num = numbers.sort()
  
  if(num[0] != num[1]) {
    return num[0]
  }

  return num[numbers.length - 1]
}

console.log(stray([1,1,2]))// => 2
console.log(stray([5,5,5,1]))// 1