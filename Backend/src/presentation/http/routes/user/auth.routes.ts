import { Router } from "express";

import { AuthController } from "../../controllers/user/AuthController.js";
import { UserRepository } from "../../../../infrastructure/repositories/UserRepository.js";
import { AuthService } from "../../../../application/services/AuthService.js";
import { LoginUser } from "../../../../domain/usecases/user/LoginUser.js";
import { RegisterUser } from "../../../../domain/usecases/user/RegisterUser.js";
import { RefreshToken } from "../../../../domain/usecases/user/RefreshToken.js";


const router = Router()


//dependencies

const userRepository=new UserRepository()
const authService = new AuthService()
const loginUser =new LoginUser(userRepository,authService)
const registerUser=new RegisterUser(userRepository)
const refreshToken= new RefreshToken(authService)


//controllers

const authController = new AuthController(loginUser,registerUser,refreshToken)

router.post("/login",authController.loginHandler)
router.post("/register",authController.registerHandler)
router.post("/refresh",authController.refreshTokenHandler)

export default router
