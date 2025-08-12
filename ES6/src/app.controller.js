import * as dotenv from "dotenv";

dotenv.config({path: path.join("./src/config/.env.dev")})
console.log(process.env.port);
import connectionDB, { stablishDBConnection } from './DB/connection.db.js'
import authController from './modules/auth/auth.controller.js'
import blogController from './modules/blog/blog.controller.js'
import userController from './modules/user/user.controller.js'
import express from 'express'
import { globalErrorHandling } from './response.js'

const bootstrap =  async() => {
    const app = express()
    const port = 3000
    //DB
    stablishDBConnection()
    //convert buffer json data
    app.use(express.json())


    //dp
await checkDBConnection()
    //app-routing
    app.get('/', (req, res) => res.json({ message: "Welcome to blog app ❤️" }))
    app.use('/auth', authController)
    app.use('/blog', blogController)
    app.use('/user', userController)
    app.all('{/*dummy}', (req, res) => res.status(404).json({ message: "In-valid app routing ❌" }))
app .use (globalErrorHandling)
    return app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}
export default bootstrap