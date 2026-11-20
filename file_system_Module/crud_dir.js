import fs from 'fs';

//create operation
fs.mkdir("./myfolder",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Folder created Successfully");
})

// read operation
fs.mkdir("./myfolder1/folder2/folder3",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Folder created Successfully");
})
