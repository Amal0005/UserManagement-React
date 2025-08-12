import { LoginDTo } from "../Dto/loginDto";
import { User } from "../entities/User";

export interface IUserLogin{
    execute(data:LoginDTo):Promise<User>
}