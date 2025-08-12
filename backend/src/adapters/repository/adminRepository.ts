import { User } from "../../domain/entities/User";
import { IAdminRepository } from "../../domain/interface/IAdminRepository";
import { UserModel } from "../../frameworks/Db/userModel";

export class AdminRepository implements IAdminRepository{
    async findByEmail(email:string):Promise<User|null>{
        return await UserModel.findOne({email:email.toLowerCase().trim()})
    }
}