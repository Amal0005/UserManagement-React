import { User } from "../entities/User";

export interface IAdminRepository{
    findByEmail(email:string):Promise<User|null>
}