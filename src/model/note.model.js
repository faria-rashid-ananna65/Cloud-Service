const mongoose = require("mongoose")
const noteSchema = new mongoose.Schema({
    title:String,
    image:String,
})
const noteModel = mongoose.model("note", noteSchema)
module.exports = noteModel