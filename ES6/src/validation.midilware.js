import joi from 'joi'
import { isValidObjectId } from 'mongoose'

const data = ['body', 'params', 'query']
export const validation = (schema) => {
  return (req, res, next) => {
    const data = {
      ...req.body,
      ...req.params,
      ...req.query
    }

    const validationErrors = []
    data.forEach(x => {
      // x = body.
      // x = params
      const result = schema?.validate(data, { abortEarly: false })
      if (result?.error) {
        validationErrors.push(result.error)
      }
    })

    if (validationErrors.length > 0) {
      return next(new Error(validationErrors, { cause: 400 }))
    } else {
      next()
      
    }
    
  }
}

export const generalValidation={
  email :joi.string().email(),
  name: joi.string().min(3).max(30),
  password: joi.string().min(8).max(20),
  confirmPassword : joi.string().valid(joi.ref('password')),
  phone: joi .string().regax(new RegExp(/^(\+20|0020|0)?1[0125][0-9]{8}$/)).message('enter valid phone number'),
  gender :joi.string().valid(Gender.male,Gender.female),
  role :joi.string().valid(Role.user,Role.admin),
  age: joi.custom( (value,helpers) => {
    return value > 18 ? value : helpers.error('age must be greater than 18')

  }),
  id: joi.string().custom((value,helpers) => {
    if(isValidObjectId(value)) {
      return true
    }else{
return helpers.error('invalid id')

    }
  })
}


