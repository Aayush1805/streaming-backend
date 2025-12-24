import dotenv from 'dotenv'
import connectDB from './db/index.js'
import app from './app.js'
dotenv.config()

const PORT = process.env.PORT || 9000


connectDB()
.then(() => {
    app.listen(`${PORT}`, () => {
        console.log(`Server is running at port: ${PORT}`);
    })
})
.catch((err) => {
    console.log("MongoDB connection Failed! ", err)
})