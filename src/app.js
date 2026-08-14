const express = require("express")
const multer = require("multer")
const file = require("./service/storage.service")
const noteModel = require("./model/note.model")

const app = express()
app.use(express.json())
const connect = multer({storage:multer.memoryStorage()})
app.post("/posts", connect.single('image'), async (req, res)=>{
    const result = await file(req.file.buffer)
    const post =await noteModel.create({
        image: result.url,
        title: req.body.title,
    })
    return res.status(201).json({
        massege:"Post done"
    })
} )

module.exports = app