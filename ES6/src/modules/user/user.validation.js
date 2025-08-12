 import joi from "joi"
 import { generalValidation } from "../../validation.midilware"
 
 
 export const getUserProfileSchema={
    params :joi.object()({
        id: generalValidation.id
    })
 }