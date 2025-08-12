import { User } from "../domain/entities/User";
import { ISearchUserUsecase } from "../domain/interface/ISerarchUser";
import { IUserRepository } from "../domain/interface/IUserRepository";

export class SearchUserUseCase implements ISearchUserUsecase{
    constructor(private userRepository:IUserRepository){}
    async execute(query: string): Promise<User[]> {
        const result=await this.userRepository.searchUser(query)
        return result
    }
}