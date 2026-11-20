console.log("Sync start")
for(let i=0;i<10;i++){
    console.log(i);
}
console.log("Sync End")

console.log("Async start")
setTimeout(() => {
    console.log("SetTimeout");
}, 1000)
console.log("Async End") // example of async code
