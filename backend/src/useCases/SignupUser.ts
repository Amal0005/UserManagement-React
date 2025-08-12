import { hash } from "bcrypt";
import { User } from "../domain/entities/User";
import { IuserSignup } from "../domain/interface/ISignupUser";
import { IUserRepository } from "../domain/interface/IUserRepository";
import { IHashPassword } from "../domain/interface/IPasswordhash";

export class UserSignupUsecase implements IuserSignup {
  constructor(
    private userRepo: IUserRepository,
    private hashedpassword: IHashPassword
  ) {}
  async execute(data: User): Promise<User> {
    const { email, phone, password,isAdmin,role } = data;
    const existingUser = await this.userRepo.findByEmail(email);
    if (existingUser) {
        
      throw new Error("User Already exists");
    }
    const existingPhone = await this.userRepo.findByPhone(phone.toString());
    if (existingPhone) {
      throw new Error("Phone Number Already Taken");
    }

    const hashed = await this.hashedpassword.hash(password);
    data.password = hashed;   

    return this.userRepo.create(data);
  }
}
