let baholar: number[] = [5, 4, 5, 3, 5, 4]
function ortacha(arr: number[]): number {
    let average:number = 0;
for (let i = 0; i < arr.length; i++) {
    average += arr[i]!;
}
return average/ arr.length
}
console.log(ortacha(baholar))
