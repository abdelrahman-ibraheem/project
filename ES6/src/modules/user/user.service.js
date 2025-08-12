import { decryptEncryption } from '../../encryption.security ';
import { asyncHandler } from '../auth/auth.service';
import jwt from 'jsonwebtoken'

const mongoose = require('mongoose')
const Schema = mongoose.Schema
const nodemailer = require('nodemailer');

const  {autorization} = req.headers;
console.log(autorization);

const decoded= jwt.verify( autorization, "FW$Q#T$#@%" );
const user= await DBservice.findById({
  model:UserModel,
  id:decoded._id
  
})
const tokenSchema = new Schema({
    _userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'user'
    },
    token: {
      type: String,
      required: true
    },
    expireAt: {
      type: Date,
      default: Date.now,
      index: { expires: 60*60*24 }
    }
})

module.exports = mongoose.model('tokens',tokenSchema)


const transporter = nodemailer.createTransport({
	service: '',
	auth: {
	user: '',
	pass: '',
	},
});

module.exports=transporter;

userSchema.pre('findOneAndUpdate', function (next) {
    let query = this;
    let update = query.getUpdate();

    if (!update.password) {
        return next();
    }

    hashPassword(update.password, function (err, hash) {
   
});
});
export const profile = asyncHandler(async(req,res,next)=>{
  const user = await DBservice.findById({
    model:UserModel,
    id:req.params.userId
  })
  req.user.phone= await decryptEncryption({cipherText:req.user.phone})

  return successResponse({res,data:{user}})
})

export const hardDelete = async (req, res, next) => {
    const id = req.params.id;
    const user = await userModel.findById(id);
    if (!user) {
        return next(new NotFoundError())
    }
    if (user.role == Roles.admin) {
        return next(new Error('this account can not be deleted'))
    }
    await user.deleteOne()
    successHandler({ res })
}

export const softDelete = async (req, res, next) => {
    const id = req.params.id;
    const LoggedUser = req.user;
    const user = await findOne({
        model: userModel,
        filter: {
            _id: id,
        }
    });

    if (!user) {
        return next(new NotFoundError())
    }

    if (LoggedUser._id != id && LoggedUser.role != Roles.admin) {
        return next(new Error('you are not allowed to delete this account'))
    }

    user.deletedBy = LoggedUser._id;
    await user.save()
    successHandler({ res })
}
export const restoreAccount = async (req, res, next) => {
  const id = req.params.id;
  const loggedUser = req.user;
  const user = await userModel.findById(id);
  
  if (!user) {
    return next(new NotFoundError())
  }
  
  if (user.isActive) {
    return next(new Error('this account not deleted', { cause: 409 }))
  }

  // admin check
  if (!(loggedUser.role === Roles.admin || (user._id.toString() === id && user.deletedBy.toString()))) {
    return next(new Error('you are not allowed to restore this account', { cause: 401 }))
  }
  
  user.isActive = true
  user.deletedBy = undefined
  await user.save()
  successHandler({ res })
}


export const profileImage = async (req, res, next) => {
}

export const shareprofile= async( req, res, next) => {
  const user = req.user;
  console.log(req.protocol);
  
  const link =`${req.protocol} :// ${req.host}/user/user-profile/${user._id}`
  successHandler({ res,data:link})

}
export const userProfile= async(req,res,next)=>{
  const id = req.params.id;
  const user = await userModel.findById(id).select('email name phone gender age');
  successHandler({res,data:user})


}


