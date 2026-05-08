import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Chat } from './entities/chat.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ChatService {

    constructor(
        @InjectRepository(Chat)
        private chatRepository: Repository<Chat>
    ) {}

    async createChat(title: string, userId: number): Promise<Chat> {
        const chat = this.chatRepository.create({ title, userId });
        return this.chatRepository.save(chat);
    }

    async getChatId(id: number): Promise<Chat | null> {
        return this.chatRepository.findOne({ where: { id }, relations: ['documents'] });
    }

    async getUserChats(userId: number): Promise<Chat[]> {
        return this.chatRepository.find({ where: { userId }, relations: ['documents'] });
    }
}