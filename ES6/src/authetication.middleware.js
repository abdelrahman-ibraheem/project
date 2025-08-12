import * as DBService from './DBService.js';
import {UserModel} from './src/DB/model/User.model.js';
import { asyncHandler } from './response.js';
import { verifyToken } from './ES6/src/modules/user/token.security.js';
import { Router } from 'express';



export const authentication =()=>{
    return asyncHandler( async(req,res ,next )=>{
        const {autorization}= req.headers;
        const decoded = await verifyToken({token:autorization,});

        if (!decoded?._id) {
            return next( new Error("in-valid token",{ cause:400}) );
            
        }

        const user = await DBService.findByid({ model:UserModel,id:decoded._id})
   if (!user) {
    return next(new Error("User not found",{ cause:404 }));
    
   }

   req.user=user;
   return next()
    })
}
Object.freeze(types)
export const decodeToken = async ({authorization,tokenType : types.access,next})
if (!authorization) {
    return next( new Error("in-valid token",{ cause:404}) );
    
}
const [bearer,token]= authorization.split("")
if (!token ||! bearer) {
    return next( new Error("in-valid token") );

}

const decoded = await verifyToken(token,signature)
const user = await DBService.findByid({ model:UserModel,id:decoded._id})
let accessSignature=""
let refreshSignature=""
switch (bearer) {
    case Roles.admin:
        accessSignature=process.env.admin_access_signature
        refreshSignature=process.env.admin_refresh_signature
        break;
   case Roles.user:
        accessSignature=process.env.user_access_signature
        refreshSignature=process.env.user_refresh_signature
    default:
        break;
}
