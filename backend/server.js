import 'dotenv/config'
import connectDb from './src/db/database.js'
import app from './src/app.js'

connectDb()

const PORT = process.env.PORT || 3020
app.listen(PORT,()=> console.log(`server on listening on ${PORT}`)
)