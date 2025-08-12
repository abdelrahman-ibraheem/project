export const auth = () => {
    return async (req, res, next) => {
        const authorization = req.headers.authorization
        const user = await decodeToken({ authorization, next })
        req.user = user
        next()
    }
}

export const allowTo = (...roles) => {
    return async (req, res, next) => {
        const user = req.user
        if (!roles.includes(user.role)) {
            return next(new Error('you are not authorized to access this endpoint'))
        }
        next()
    }
}
export  const generalValidation = {
  email: joi.string().email(),
  name: joi.string().min(3).max(30),
  password: joi.string().min(8).max(20),
  confirmPassword: joi.string().valid(joi.ref('password')),
  phone: joi.string().regex(new RegExp('^(\\+20|0020)[0]?1[0125][0-9]{8}$')).message('enter valid phone number'),
  gender: joi.string().valid('male', 'female'),
  role: joi.string().valid('admin', 'user')
}
