import { LoginDTo } from "../Dto/loginDto";

export interface IAdminUseCase{
 execute(data:LoginDTo):Promise<{accessToken:string,refreshToken:string,admin:{id:string,email:string,role:string}}>
}