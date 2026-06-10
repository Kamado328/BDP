import { UserRepository } from "../repository/UserRepository";
import { User } from "../entity/User";

export class UserService {
    async create(data: Partial<User>): Promise<User> {
        const userExists = await UserRepository.findByEmail(data.email!);
        if (userExists) {
            throw new Error("Usuário com este email já existe");
        }

        const newUser = UserRepository.create(data);
        await UserRepository.save(newUser);
        return newUser;
    }

    async findAll(): Promise<User[]> {
        return UserRepository.find();
    }

    async findById(id: number): Promise<User | null> {
        return UserRepository.findOneBy({ id });
    }
}
