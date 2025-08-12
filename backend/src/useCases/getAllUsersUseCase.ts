import { User } from "../domain/entities/User";
import { IGetAllUsers } from "../domain/interface/IGetAllUsers";
import { IUserRepository } from "../domain/interface/IUserRepository";

export class GetAllUsersUseCase implements IGetAllUsers {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise< User[] > {
    const users = await this.userRepository.getAllUsers();
    console.log(users);
    
    return users ;
  }
}
