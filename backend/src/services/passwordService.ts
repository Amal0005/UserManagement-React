import bcrypt from "bcrypt";

import { IHashPassword } from "../domain/interface/IPasswordhash";


export class PasswordsService implements IHashPassword{
   async hash(password: string): Promise<string> {
       return bcrypt.hash(password,10)
   }
   async compare(password: string, hashed: string): Promise<boolean> {
        return bcrypt.compare(password,hashed)
   }
}