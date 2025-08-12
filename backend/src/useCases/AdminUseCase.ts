import { AdminRepository } from "../adapters/repository/adminRepository";
import { LoginDTo } from "../domain/Dto/loginDto";
import { User } from "../domain/entities/User";
import { IAdminUseCase } from "../domain/interface/IAdminUseCase";
import { IHashPassword } from "../domain/interface/IPasswordhash";
import { ITokenService } from "../domain/interface/ITokenService";

export class AdminUseCase implements IAdminUseCase{
    constructor(
        private adminRepository:AdminRepository,
        private hashService:IHashPassword,
        private tokenService:ITokenService
    ){}
    async execute(data: LoginDTo): Promise<{ accessToken: string; refreshToken: string; admin: { id: string; email: string; role: string; }; }> {
        const {email,password}=data
        const admin=await this.adminRepository.findByEmail(email)
        if(!admin)throw new Error("Admin not found")
            const isPasswordValid=await this.hashService.compare(password,admin.password)
        if(!isPasswordValid)throw new Error("Incorrect Password")
            const payLoad={id:admin.id,email:admin.email,role:admin.role}
        const accessToken=this.tokenService.generateAccessToken(payLoad)
        const refreshToken=this.tokenService.generateRefreshToken(payLoad)

            return {
            accessToken,
            refreshToken,
            admin: {
                id: admin.id?.toString() ?? "",
                email: admin.email,
                role: admin.role
            }
        };
    }
}