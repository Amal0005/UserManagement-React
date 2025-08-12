import { Router,Request,Response } from "express";
import { adminController } from "../dependencyInjuction";

export class AdminRoute{
    public adminRouter:Router;
    constructor(){
        this.adminRouter=Router()
        this.setRoutes()
    }
    private setRoutes():void{
        this.adminRouter.post("/login",(req:Request,res:Response)=>{
            adminController.login(req,res)
        })
        this.adminRouter.get("/users",(req:Request,res:Response)=>{
            adminController.getAllUsers(req,res)
        })
        this.adminRouter.get('/users/search',(req:Request,res:Response)=>{
            adminController.searchUser(req,res)
        })
    }
}