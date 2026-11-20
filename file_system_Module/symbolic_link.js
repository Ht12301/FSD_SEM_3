import fs from 'fs';
fs.symlink("notes.txt", "link.text", (err) => {
    if (err) {
        console.log(err);
        return
    }
    console.log("Symbolic link created");
})

fs.rename("config.txt", "notes.text",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File name changed");
})
