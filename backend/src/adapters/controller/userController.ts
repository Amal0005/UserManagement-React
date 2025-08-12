import { strict } from "assert";
import { IUserLogin } from "../../domain/interface/ILoginUser";
import { IuserSignup } from "../../domain/interface/ISignupUser";
import {Request,Response} from "express"

export class UserController{
    constructor(
        private signupUseCase:IuserSignup,
        private loginUseCase:IUserLogin
    ){}
    async signUp(req:Request,res:Response){
        try {
            const user= await this.signupUseCase.execute(req.body)
            res.status(201).json(user)
        } catch (error:any) {
            res.status(400).json({message:error.message})
        }
    }
    async login(req:Request,res:Response){
       
        try {
            const user=await this.loginUseCase.execute(req.body)

            res.cookie("refreshToken",user.refreshToken,{
                httpOnly:true,
                secure:process.env.NODE_ENV==="production",
                sameSite:"strict",
                maxAge:process.env.MAX_AGE?Number(process.env.MAX_AGE):7*24*60*60*1000
            })
            console.log(user)
            res.status(201).json(user)

        } catch (error:any) {
            res.status(400).json({message:error.message})
        }
    }
}