import { validateHeaderValue } from "http";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/interface/IUserRepository";
import { UserModel } from "../../frameworks/Db/userModel";

export class UserRepository implements IUserRepository {

async create(user: User): Promise<User> {
const newUser=await UserModel.create(user)
return newUser.toObject()
}
async findByEmail(email: string): Promise<User | null> {
    return await UserModel.findOne({email})
}
async findByPhone(phone: string): Promise<User | null> {
    return await UserModel.findOne({phone})
}
async findAll(): Promise<User[]> {
    return await UserModel.find().lean()
}
    async getAllUsers():Promise<User[]>{
        return await UserModel.find({role:"user"}).lean()
    }
    async searchUser(Query: string): Promise<User[]> {
        const regex=new RegExp(Query,"i")
        return await UserModel.find({name:{$regex:regex}}).select("name email").limit(10).exec()
    }
}
