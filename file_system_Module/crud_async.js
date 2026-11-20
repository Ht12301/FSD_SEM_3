import fs from'fs'  

//create operation
fs.writeFile("notes.txt", "Hello World", (err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File created");
})

// read operation
fs.readFile("notes.txt",  (err, data)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Data:",data);
})

// update opertion
fs.appendFile("notes.txt", "Deep learning is the subset of AI", (err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File updated");
})

// delete operation
fs.rm("notes.txt", (err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File deleted");
})
