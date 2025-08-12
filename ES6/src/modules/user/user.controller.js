import { validation } from '../../validation.midilware.js';
import * as userService from './user.service.js'
import { Router } from "express";
import { getUserProfileSchema } from './user.validation.js';

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { authenticate } = require('../middleware/auth'); 

router.patch("/soft-delete/:id",auth(),softDelete())
router.patch("/hard-delete/:id",auth(),allowTo(Roles.admin),hardDelete())

router.use(authMiddleware);
router.get("/",  auth(), userService.profile)
module.exports=router;
router .get ('/:id',validation(getUserProfileSchema),getUserProfile)
router.get ('/share-profile', auth(), userService.shareprofile)
router.get ('/user-profile', auth(), userService.userProfile)
export default router