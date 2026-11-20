function greet(username, callback) {
    console.log("Welcome")
    setTimeout(() => {
        callback(username)
    }, 1000)
}
greet("john",(username)=>{
    console.log(username)
},(harendra)=>{
    console.log(harendra)
})