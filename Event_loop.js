 const fs = require("fs")
console.log("Synchronous Task")

setTimeout(() => {
    console.log("setTimeout");
})

setInterval(function (){
    console.log("setInterval");
},2000)


// event loop first check the quue b/c it has highest priority than the 6 event loop
//Microtask Queue. --- for promises,async,then
//nextTick Queue. ---- 


fs.writeFile("notes.txt", "Hello ELCE-B",function(err){
    if(err){
        console.log("Err");
    return
}

setTimeout(() => {
    console.log("setTimeout Inside fs write method");
}, 0);
setImmediate(() => {
    console.log("setImmediate Inside fs write method");
})
setImmediate(() => {
    console.log("setImmediate");
});
console.log("File has been written");    

})

console.log("Another Synchronous task")


Promise.resolve().then(() => {
    console.log("Promise Resolved");
})

process.nextTick(() => {
    console.log("Next Tick");
})