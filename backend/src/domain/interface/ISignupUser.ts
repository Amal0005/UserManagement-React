import { User } from "../entities/User";

export interface IuserSignup{
     execute(data:User):Promise<User>
}