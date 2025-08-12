
import { userModel } from '../../DB/models/User.model.js';
import { asyncHandler,successResponse } from '../../response.js';
import { compareHash,generateHash } from '../../hash.security.js';
import bcrypt, { compare } from 'bcryptjs';
import* as DBService from '../../DB/db.service.js'
import { generateEncryption } from '../../encryption.security .js';
import { generateToken } from '../../modules/user/token.security.js';
import { create } from 'domain';
import { TokenExpiredError } from 'jsonwebtoken';
import { log } from 'console';



export const signup  = asyncHandler(async (req,res,next)=>{
    const {fullName,email,password,phone,gender,role,age,emailOtp}= req.body 
  console.log({fullName,email,password,phone,role,age,emailOtp:hash(otp)});
  emailEmitter.emit('sendEmail',{fullName:user.name,otp,email:user.email})
  
  const isExist = await findOne({
    filter: {
      $or:[
        {email},
        {phone}
    
      ]
    }
  })
if (isExist) {
  return next(new Error(isObjectIdOrHexString.phone==phone?
    "Phone number is already in use"
    : "Phone number is not in use"
  ));
  
}
const User = await create({
  model:userModel,
  data: {fullName,email,password,phone,gender,role,age,emailOtp :hash(otp)}
})
    if (await DBService.findOne({model:userModel,filter:{email}})) {
      return next( new Error("Email already exist",{cause:409}))
      
    }
    const hashPassword= bcrypt.hashSync(password,12)
    const encPhone= await generateEncryption({plaintext:phone})
    const [user] = await DBService.create([{
      model:userModel,
      data:[{fullName,email,password:hashPassword,phone:encPhone}]
    }])
fullName,email,password,phone
  return res.json ({ message: 'Signup route is working',user});
    
 
    
  
})



export const resendOtp= async (req,res,next)=>{
  const {email}= req.body
  const url=req.url
  let type= "emailOtp"
  let event= "sendEmail"
  if (url.includes('password')) {
    type = "passwordOtp"
    
  }
  
  const user = await userModel.findOne({filter:{email}})
  if (!user) {
    return next(new Error("User not found",{cause:404}))
  }
}
const otp = createOtp()
await userModel.updateOne({email},{
  emailOtp:{
    otp:hash(otp),
    expiresIn: Date.now()+60000
  }
})
export const login = asyncHandler(async (req,res,next)=>{

    const {email,password}= req.body 
 const user = await DBService.findOne({
  model:userModel,
  filter:{
    email
  }
 })
    if (!user) {
      return next( new Error("Email already exist",{cause:409}))
      
    }
const match = await compareHash({ plaintext:password,hashvalue:user.password})
if (!match) { 
  return next(new Error("in-valid login data"))
  
}
const access_token = await generateToken({
  payload: { user: user._id },
 
})
const refresh_token = await generateToken({
  payload: { user: user._id },
    secret: process.env.process.env.REFRSH_TOKEN_SIGNATURE ,
  options:{
    expiresIn:process.env.REFRSH_TOKEN_EXPIRES_IN
  }
})

switch (user.role) {
  case Roles.admin:
    accessSignature=process.env.admin_access_signature
        refreshSignature=process.env.admin_refresh_signature

    break;

  default:
    break;
}
  return successResponse({res,data:{access_token,refresh_token}});
    
 
    
  
})

export const confirmEmail= async (req,res,next)=>{
  const {otp,email}= req.body;
  const user = await userModel.findOne({ email})
if (!user) {
  return next (new Error("user not found",{cause:404}))
  
}
if (user.emailOtp.expiresIn<Date.now()) {
  return next(new ExpiredError())
  
}
if (!compare(otp,user.emailOtp)) {
  return next(new Error("invalid otp",{cause:400}))
  
}

successResponse({res,status:200})
await userModel.updateOne({_id:user._id},{
  confirmed:true,
  $unset:{
    emailOtp:1
  }
})
}

export const forgetPass = async (req,res,next)=>{
  const {email}= req.body;
  const user = await userModel.findOne({ email})
  if (!user) {
    return next (new Error("user not found",{cause:404}))
    }
    if (!user.confirmed) {
      return next(new Error("user not confirmed",{cause:400}))
      
    }
}
export const changePass = async (req,res,next)=>{
    const {email,otp,password}= req.body;
    const user = await userModel.findOne({ email})
    if (!user) {
      return next (new Error("user not found",{cause:404}))
      
    }
    if (user.confirmed) {
      return next(new Error("user already confirmed",{cause:400}))

      
    }
    if (user.passwordOtp.expiresIn<=Date.now()) {
      return next(new Error("otp expired ... pls reconfirm your email"))


      
    }
    if (!compare(otp,user.passwordOtp)) {
      return next(new Error("invalid otp",{cause:400}))
      
    }
}
await userModel.updateOne({_id:user._id},{
  password,//hamada
  $unset :{
    passwordOtp:""

  },
  changedCredentialsAt: Date.now()
})

export const updatePass = async (req, res, next) => {
  const { oldPassword, newPassword } = req.body;
  const user = req.user;
  
  if (!compare(oldPassword, user.password)) {
    return next(new InValidCredentials())
  }
  
  if (compare(newPassword, user.password)) {
    return next(new UsedPasswordError())
  }
  
  for (const password of user.oldPasswords) {
    if (compare(newPassword, password)) {
      return next(new UsedPasswordError())
    }
  }
  
  user.oldPasswords.push(user.password)
  user.password = newPassword
  user.changedCredentialsAt = Date.now()
  await user.save()
  successfulandler({ res })
}
export const uploadFile = () => {
  const storage = multer.diskStorage({
    destination: (req, file, callback) => {
      const dest = path.resolve('.', `uploads/${req.user_id}.${req.user.name}`)
      console.log(dest);
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true })
      }
      callback(null, dest)
    },
    filename: (req, file, callback) => {
      const name = req.user.name + "__" + file.originalname
      callback(null, name)
    }
  })
  
  return multer({ storage })
}
export const socialLogin= async(req,res,next)=>{
  const{idToken}=req.body
  console.log({idToken});
  const ticket= await client.verfyIdToken({
    idToken,
    audience: process.env.audience
  })
const {email,name,email_verfied}= ticket.getPayload()
let user = await userModel.findOne({email})
if (!user) {
  user = await userModel.create({ email, name, })
  
}


  
}


export const updateUser = async (req, res, next) => {
  const {name,phone}= req.body;
  const user = req.user;
const updatedUser = await userModel.updateOne({_id: user._id}, {
  name,
  phone
})
successHandler({ res })

}

export const updateEmail = async (req, res, next) => {
    const { newEmail } = req.body;
    const user = req.user;

    if (newEmail === user.email) {
        return next(new Error('enter unused email'))
    }

    const isExist = await userModel.findOne({ email: newEmail });
    if (isExist) {
        return next(new Error('this email already exist'))
    }

    // old email
    const oldEmailOtp = createOtp()
    user.emailOtp.otp = hash(oldEmailOtp)
    user.emailOtp.expireIn =  Date.now() + 60 * 1000
    emailEmitter.emit('sendEmail', { name: user.name, email:user.email, otp:oldEmailOtp })

    // new email
    const newEmailOtp = createOtp()
    user.newEmailOtp.otp = hash(newEmailOtp)
    user.newEmailOtp.expireIn = new Date.now() + 60 * 1000
       emailEmitter.emit('sendEmail', { name: user.name, email:newEmail, otp:newEmailOtp })

    // make confirmed = false
    user.confirmed = false

//store temp email
user.newEmail = newEmail
await userModel.save()
successHandler({ res })
  }
export const confirmUpdateEmail= async(req,res,next)=>{
const {oldEmailOtp,newEmailOtp,email} = req.body;
const user = await userModel.findOne({email})
if(!user) return next(new Error('user not found'))

if (user.emailOtp.expiresIn<Date.now()||user.newEmailOtpemailOtp.expiresIn<Date.now()) {
  return next(new ExpiredError())
  
}
if (!compare(oldEmailOtp,user.emailOtp||!compare(newEmailOtp,user.newEmailOtpemailOtp)) ){
  return next(new Error("invalid otp",{cause:400}))
  
}
user.email= user.newEmail
user.confirmed= true
user.emailOtp = undefined
user.newEmailOtp = undefined
user.newEmail = undefined
user.changedCredentialsAt=Date.now()
await user.save()



successHandler({res,data:user})

}
export const resendUpdateEmailOtp = async (req, res, next) => {
    const { email } = req.body
 
    const user = await userModel.findOne({ email })
    if (!user) {
        return next(new Error('user not found', { cause: 404 }))
    }
    // old email
    const oldEmailOtp = createOtp()
    user.emailOtp.otp = hash(oldEmailOtp)
    user.emailOtp.expireIn =  Date.now() + 60 * 1000
    emailEmitter.emit('sendEmail', { name: user.name, email:user.email, otp:oldEmailOtp })

    // new email
    const newEmailOtp = createOtp()
    user.newEmailOtp.otp = hash(newEmailOtp)
    user.newEmailOtp.expireIn = new Date.now() + 60 * 1000
       emailEmitter.emit('sendEmail', { name: user.name, user:newEmail, otp:newEmailOtp })

    successHandler({ res, status: 202 })
}
