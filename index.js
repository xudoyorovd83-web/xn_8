//1-masala 
// function palindrom(word){
// let reversed=word.split('').reverse().join('')
// return word===reversed
// }
// console.log(palindrom("kiyik"));

//2-masala
// function ikkilik(num){
//     if(num===0) return 0
//     let a =  ""
//     while (num>0){
//         a=(num%2)+a
//         num =Math.floor(num/2)
//     }
//     return a
// }
// console.log(ikkilik(10));

//3-masala
// function elements(arr,i,j) {
//     for (let k = 0; k < arr.length; k++) {
//         if (k === i) {
//             let temp = arr[i]
//             arr[i] = arr[j]
//             arr[j] = temp
//             break
//         }
//     }
//     return arr
// }
// console.log(elements([1, 2, 3, 4, 5], 1, 2)); 

// //4-masala
// function letterFrequensy(word){
// let result={}
// for (let i = 0; i < word.length; i++) {
//   let a=word[i]
//   if(result[a]){
//     result[a]++
//   }else{
//     result[a]=1
//   }
    
// }
// return result
// }
// console.log(letterFrequensy('lavaskript')); 

// 5-masala
// function isAnagram(str1,str2){
// if(str1.length !==str2.length){
//     return false
// }
// let a1={}
// let a2={}
// for (let i = 0; i <str1.length; i++) {
//    let b1=str1[i]
//    let b2=str2[i]

//     a1[b1]=(a1[b1] ||0)+1
//     a2[b2]=(a2[b2] ||0)+1
// }

//     for (let key in a1) {
//         if (a1[key] !== a2[key]) {
//             return false
//         }
//     }
// return true
// }
// console.log(isAnagram("listen","exelent" ));  
  
//6-masala
// function Substring(str) {
//     let start =0
//     let maxLength = 0
//     let maxSubstring = ""
//     let seen = {}

//     for (let end = 0; end < str.length; end++) {
//         let char = str[end];

//         if (seen[char] >= start) {
//             start = seen[char] + 1
//         }

//         seen[char] = end

//         let currentLength = end - start + 1
//         if (currentLength > maxLength) {
//             maxLength = currentLength;
//             maxSubstring = str.slice(start, end + 1)
//         }
//     }

//     return maxSubstring
// }
// console.log(longestUniqueSubstring("abcabcbb")); 

//7-masala
// function maxSubArraySum(arr) {
//     let currentSum = arr[0]
//     let maxSum = arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         currentSum = Math.max(arr[i], currentSum + arr[i])
//         maxSum = Math.max(maxSum, currentSum)
//     }

//     return maxSum
// }

// console.log(maxSubArraySum([-2,1,-3,4,-1,2,1,-5,4])); 
    

//8-masala
// function findTwoSum(arr) {
//     let result = 9
//     let seen = {}
//     for (let i = 0; i < arr.length; i++) {
//         let need = result - arr[i]

//         if (seen[need]) {
//             return [need, arr[i]];
//         }
//         seen[arr[i]] = true
//     }

//     return null
// }
// console.log(findTwoSum([2, 7, 11, 15])); 

//9-masala
// function longestSubarray(arr) {
//     let maxLen =0
//     let result =[]
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i; j < arr.length; j++) {
//             let sub = arr.slice(i, j + 1)
//             if (sub.length > maxLen) {
//                 maxLen = sub.length
//                 result = sub
//             }
//         }
//     }

//     return [maxLen, result]
// }

// console.log(longestSubarray([1,4,200,2,3]));

//10-masala
// function sumPositivesAndNegatives(arr){
//     let positiveSum = 0
//     let negativeSum = 0
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0){
//             positiveSum += arr[i]
//         } else if (arr[i] < 0) {
//             negativeSum += arr[i]
//         }
//     }
//     return {
//         positive: positiveSum,
//         negative: negativeSum
//     };
// }
// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));
