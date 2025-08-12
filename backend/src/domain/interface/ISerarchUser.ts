import { User } from "../entities/User";

export interface  ISearchUserUsecase{
    execute(query:string):Promise<User[]>
}