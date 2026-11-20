import http  from 'http'
import fs from 'fs'

const homepage =fs.readFileSync("home.html", {encoding: "utf-8"})
const jsonData = fs.readFileSync("./config.json", {encoding: "utf-8"})

const server = http.createServer((req,res)=>{
   // res.statusCode = 200;
//res.setHeader('Content-Type', 'application/json');
 res.setHeader(200, {
    'Content-Type': 'text/html'
 });
    //res.end("hello from server")


//server.listen(3000, ()=>{
  //  console.log("server is running..");
if(req.url === "/"){
    res.end(homepage)
}
else if(req.url === "/config"){
    const config = fs.readFileSync("config.json", {encoding: "utf-8"});
    res.end(config)
}else{
    res.end("page not found")
}
})
server.listen(3000, ()=>{
     })