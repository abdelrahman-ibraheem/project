import joi from "joi"
import { generalValidation } from "../../validation.midilware"

export const loginSchema = {
  body: joi.object({
  email: generalValidation.email.required(),
    password: joi.generalValidation.password.required()
  })
}


export const confirmEmailSchema = joi.object({
  otp: joi.number().required(),
  id: joi.string().required()
})


export const resendCodeSchema ={
  body : joi.object().keys({
  email: generalValidation.email.required(),

  }).required()
}
export const signupSchema= {
  body : joi.object({
name: joi.generalValidation.name.required(),
  email: generalValidation.email.required(),
password: joi.generalValidation.password.required(),
confirmPassword : joi.generalValidation.confirmPassword.required(),
phone: joi .generalValidation.phone.required(),
gender :joi.generalValidation.gender.required(),
role :joi.generalValidation.role.required(),
age: joi.generalValidation.age.required(),


  }).required()
}