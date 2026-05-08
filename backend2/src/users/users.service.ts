import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>
    ) { }

    findAll(): Promise<User[]> {
        return this.usersRepository.find({ relations: ['chats'] });
    }

    findOne({ email, username }: { email?: string, username?: string }): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { email, username },
            relations: ['chats'],
        });
    }

    findOneById({ id }: { id: number }): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { id },
            relations: ['chats'],
        });
    }

    async remove(id: number): Promise<void> {
        await this.usersRepository.delete(id);
    }

    async createUser(userData: { username: string; email: string; password: string }): Promise<User> {
        const newUser = this.usersRepository.create(userData);
        return this.usersRepository.save(newUser);
    }
}
