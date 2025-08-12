import { validation } from '../../validation.midilware.js';
import * as authService from './auth.service.js'
import { Router } from 'express'
import { confirmEmailSchema, signupSchema } from './auth.validation.js';
const router = Router();

router.post("/login", authService.login)
router.post("/signup",validation(signupSchema),   authService.signup)
router.patch( '/confirm-email/:id',validation(confirmEmailSchema),authService.confirmEmail )
router.patch('/resend-email-otp',authService.resendOtp)
router.patch( '/forgot-password',authService.forgetPass )
router.patch( '/change-password',authService.changePass )
router. post ('/social-login',authService.socialLogin)
router .patch("/update-email",auth(),authService.updateEmail)

router.patch('/confirm-update-email',authService.confirmUpdateEmail )
router.patch( '/resend-change-email-otp',authService.resendUpdateEmailOtp )
export default router