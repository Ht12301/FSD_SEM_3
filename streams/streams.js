import fs from 'fs';

const readStream = fs.createReadStream("notes.txt", (chunk) =>{
    console.log("Data Received: ");
    console.log(chunk);

})
readStream.on("end",()=>{
    console.log("Data end");
})

readStream.on("error",(error)=>{
    console.log(error);
})

const writeStream = fs.createWriteStream("Output.txt")
writeStream.on("finish",()=>{
    console.log("write operation finish");

}
)

// for handling the data from readStream to writeStream we can use pipe method
readStream.pipe(writeStream)