import  ConnectionDB  from "./DB/connection.db.js";
import authRouter from "./modules/auth/auth.controller.js"
import userRouter from "./modules/user/user.controller.js"
import messageRouter from "./modules/message/message.controller.js"
import cors from "cors"
const bootstrap= async(app,express)=>{
    app.use(cors())
    app.use(express.json())
    ConnectionDB()
    const port = process.env.PORT || 3000
    app.use('/uploads',express.static("./uploads"))
    app.use("/auth",authRouter)
    app.use("/user",userRouter)
    app.use("/message",messageRouter)
    app.use((err,req,res,next)=>{
        res.status(500).json({message:err.message})

    })

    app.listen(port,()=>{})
    console.log(`Server is running on port ${port}`)
}