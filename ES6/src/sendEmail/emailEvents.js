import {EventEmitter}from"events"
import { sendEmail } from "./sendEmail.js"
export const emailEmitter=new EventEmitter()


emailEmitter.on('sendEmail',({ name,email,otp}) =>{
    sendEmail({
    to :user.email,
subject:"confirm your email",
html: template(otp,user.name,"confirm your email")
})
})