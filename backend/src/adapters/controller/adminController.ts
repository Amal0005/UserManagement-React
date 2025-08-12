import { IAdminUseCase } from "../../domain/interface/IAdminUseCase";
import { query, Request, Response } from "express";
import { LoginDTo } from "../../domain/Dto/loginDto";
import { IGetAllUsers } from "../../domain/interface/IGetAllUsers";
import { ISearchUserUsecase } from "../../domain/interface/ISerarchUser";

export class AdminController {
  constructor(private adminLoginUseCase: IAdminUseCase,private getAllUsersUseCase:IGetAllUsers, private searchUserUseCase:ISearchUserUsecase) {}

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const result = await this.adminLoginUseCase.execute({ email, password });
      if (result.admin.role !== "admin") {
        res
          .status(403)
          .json({ success: false, message: "Only Admins are allowed" });
        return;
      }
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: process.env.MAX_AGE ? Number(process.env.MAX_AGE) : undefined,
      });
      res.status(200).json({
        success: true,
        accessToken: result.accessToken,
        admin: result.admin,
      });
    } catch (error) {
      console.error("Admin Login Error", error);
      res.status(400).json({ success: false, message: error });
    }
  }
  async getAllUsers(req:Request,res:Response):Promise<void>{
    
    try {
        const users=await this.getAllUsersUseCase.execute()
        res.status(200).json({success:true,users})
    } catch (error) {
        res.status(500).json({success:false,message:"error"})
        console.error(error);
        
    }
  }
  async searchUser(req:Request,res:Response):Promise<void>{
    try {
        const value=req.query.q
        if(typeof value!=="string"||value.trim()==""){
            res.status(400).json({message:"The value should be string"})
            return
        }
        const users=await this.searchUserUseCase.execute(value)
    res.status(200).json({success:true,data:users})
    } catch (error) {
        res.status(400).json({
            success:false,
        })
        console.error(error);
    }
  }

}
