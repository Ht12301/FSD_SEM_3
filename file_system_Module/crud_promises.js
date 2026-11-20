import fs from "fs/promises"

fs.writeFile("notes.txt", "Hello Module")
.then((response)=>{
    console.log(response);

})
.catch((err)=>{
    console.log(err);
})

fs.readFile("notes.txt", {encoding: "utf8"})
.then((response)=>{
    console.log("Data: ", response);
})
.catch((error)=>{
    console.log("Error: ", error.message);
})

async function updateFile(filename){
    await fs.appendFile("notes.txt", "Conulation neural network");
console.log("File updated Successfully");
}

updateFile("notes.txt")