import express from 'express'
import fs from "fs/promises"
const app = express()

// Middleware
app.use(express.json())
app.use(express.static("public"))
app.use(simpleMiddleware)

function simpleMiddleware(req, res, next) {
    console.log("Hello from middleware")
    next()
}
app.use(simpleMiddleware())


const bookData = JSON.parse(await fs.readFile("./data/books.json"))
// console.log(bookData);

app.get("/api/v1/books", (req, res) => {
    res.status(200).json({
        staus: "success",
        data: {
            books: bookData
        }
    })
})

app.get("/api/v1/books/:id", (req, res) => {
    try {
        const book = bookData.find((book) => book.id === req.params.id)
        if (!book) {
            return res.status(404).json({
                status: "fail",
                message: "Book not found"
            })
        }
        res.status(200).json({
            status: "success",
            data: {
                book
            }
        })
    }
    catch (err) {
        res.status(500).json({
            status: "error",
            message: err.message
        })
    }
})

app.post("/api/v1/books", async (req, res) => {
    try {
        bookData.push(req.body)
        await fs.writeFile("./data/books.json", JSON.stringify(bookData))
        res.status(201).json({
            status: "success",
            data: {
                book: req.body
            }
        });

    }
    catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        })
    }
})




app.patch("/api/v1/books/:id", async (req,res)=>{
    let {id} = req.params  // object destructing
    let bookToupdate = bookData.find(book => book.id === id)
    const bookIndex = bookData.indexOf(bookToupdate)
    bookData[bookIndex] = updatedBook
    await fs.readFile("./data/books.json", JSON.stringify(bookData))
    res.status(200).json({
        status: "success",
        data: {
            book: updatedBooks
        }
    })

    let updatedBook = Object.assign(bookToupdate, req.body)



})

app.listen(8000, () => {
    console.log("Server is runnning...")
})