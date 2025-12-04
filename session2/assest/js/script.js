// 1
// let arr = [1, 4, 7, 2, 9, 12];
// let odd = [];
// for(let i=0; i<arr.length; i++){
//     if(arr[i] % 2>0 ){
//         odd.push(arr[i]);
//         arr.splice(i,1);
//         i--;
//     }
// }
// console.log(arr);
// console.log(odd);


// 2
// let arr = [5, 0, 2, 0, 8, 1];
// let zero = 0;
// for (let i= 0; i< arr.length; i++) {
//     if (arr[i] === 0) {
//         arr.splice(i, 1);
//         i--;
//         zero++;
//     }
// }
// while (zero--) {
//     arr.push(0);
// }
// console.log(arr);



// 3
// let li = [50, 1200, 300, 80, 1500, 500];
// let sum = 0;
// for(let i = 0; i < li.length; i++){
//     if(li[i] < 100){
//         li.splice(i, 1);
//         i--;
//     } else {
//         if(li[i] > 1000){
//             li[i] = li[i] - (li[i] * 0.2);
//         }
//         sum += li[i];
//     }
// }
// console.log(li);
// console.log(sum);



// 4
// let arr = [10, 20, 10, 30, 20, 40];
// let newArr = [];
// for (let i = arr.length - 1; i>= 0; i--) {
//     newArr.push(arr[i]);
// }
// arr = newArr;
// console.log(arr);



// 5
let arr = [10, 20, 10, 30, 20, 40];
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
            arr.splice(j, 1); 
            j--; 
                }
    }
}
console.log(arr);


