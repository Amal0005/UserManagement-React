import { UserLoginUsecase } from "../../useCases/LoginUser";
import { UserSignupUsecase } from "../../useCases/SignupUser";
import { UserRepository } from "../../adapters/repository/userRepository";
import { PasswordsService } from "../../services/passwordService";
import { UserController } from "../../adapters/controller/userController";
import { JwtSevice } from "../../services/jwtService";
import { AdminRepository } from "../../adapters/repository/adminRepository";
import { AdminUseCase } from "../../useCases/AdminUseCase";
import { AdminController } from "../../adapters/controller/adminController";
import { GetAllUsersUseCase } from "../../useCases/getallUsersUseCase";
import { SearchUserUseCase } from "../../useCases/searchUserUseCase";

const userRepository = new UserRepository();
const passwordService = new PasswordsService();
const jwtservice=new JwtSevice()
const adminRepository=new AdminRepository()




const signupUseCase = new UserSignupUsecase(userRepository, passwordService,);
const loginUseCase = new UserLoginUsecase(userRepository, passwordService,jwtservice);
const adminLoginUseCase=new AdminUseCase(adminRepository,passwordService,jwtservice)
const getAllUsersUseCase=new GetAllUsersUseCase(userRepository)
const getSearchUserUseCase =new SearchUserUseCase(userRepository)

export const signupController = new UserController(signupUseCase, loginUseCase);
export const adminController= new AdminController(adminLoginUseCase,getAllUsersUseCase,getSearchUserUseCase)
