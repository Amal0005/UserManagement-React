import { IUserLogin } from "../domain/interface/ILoginUser";
import { IUserRepository } from "../domain/interface/IUserRepository";
import { IHashPassword } from "../domain/interface/IPasswordhash";
import { ITokenService } from "../domain/interface/ITokenService";
import { LoginDTo } from "../domain/Dto/loginDto";
import { User } from "../domain/entities/User";

export class UserLoginUsecase implements IUserLogin {
  constructor(
    private userRepo: IUserRepository,
    private hashService: IHashPassword,
    private tokenService: ITokenService
  ) {}

  async execute(data: LoginDTo): Promise<User> {
  const { email, password } = data;

  const user = await this.userRepo.findByEmail(email);
  if (!user) throw new Error("User Not Found");

  const isPasswordValid = await this.hashService.compare(password, user.password);
  if (!isPasswordValid) throw new Error("Invalid Credentials");

  const payload = { id: user.id, email: user.email, role: user.role };
  const accessToken = this.tokenService.generateAccessToken(payload);
  const refreshToken = this.tokenService.generateRefreshToken(payload);

  return {
    ...user,
    accessToken,
    refreshToken,
  };
}

}
