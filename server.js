
const app = require('./src/app')
const connectDB = require('./src/db/db')

const port = process.env.PORT || 3000

connectDB().then(() => {

    app.listen(port, () => {
        console.log("Server is running at port 3000")
    })

}).catch((error) => {
    console.log(error)
})
