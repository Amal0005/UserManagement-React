import bcrypt from "bcrypt";

 export interface IHashPassword{
    hash (password:string):Promise<string>;
    compare(password:string,hashed:string):Promise<boolean>
}