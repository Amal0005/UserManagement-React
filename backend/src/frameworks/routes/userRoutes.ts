import { Request, Response, Router } from "express";
import { signupController } from "../dependencyInjuction";

export class UserRoute {
  public userRouter: Router;

  constructor() {
    this.userRouter = Router();
    this.setRoutes();
  }
  private setRoutes():void{
    this.userRouter.post('/signup',(req:Request,res:Response)=>{
        signupController.signUp(req,res)
    })
    this.userRouter.post("/login",(req:Request,res:Response)=>{
    signupController.login(req,res)
    })
  }
}

