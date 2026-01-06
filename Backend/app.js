const express = require("express")
const mongoose = require("mongoose")
const { PORT, MONGODB_URL } = require("./config/config")
const app = express()
const cors = require("cors")

const UserRoute = require("./Routes/User.route.js")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use("/user", UserRoute)


async function DB() {
    console.log(MONGODB_URL);

    try {
        const conn = await mongoose.connect(MONGODB_URL);
        // console.log(data)

    } catch (err) {
        console.log("Error : ", err)
    }

}
DB();

app.get("/", (req, res) => {
    res.send("Hello User From App")
})



app.listen(PORT, () => {
    console.log(`Server is Running on ${PORT} `)
})