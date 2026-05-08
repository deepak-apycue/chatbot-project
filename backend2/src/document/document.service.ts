import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './entities/document.entity';

@Injectable()
export class DocumentService {

    constructor(
        @InjectRepository(Document)
        private documentsRepository: Repository<Document>
    ) { }

    async createDocument(content: string, userId: number): Promise<Document> {
        const newDocument = this.documentsRepository.create({ content, userId });
        
        return this.documentsRepository.save(newDocument);
    }

    async deleteDocument(id: number): Promise<void> {
        const document = await this.documentsRepository.findOneBy({ id });
        if (!document) {
            throw new Error('Document not found');
        }
        return void this.documentsRepository.delete(id)
    }

    async getDocuments(): Promise<Document[]> {
        return this.documentsRepository.find({relations: ['chat']});
    }

    async getDocumentById(id: number): Promise<Document | null> {
        return this.documentsRepository.findOne({ where: { id }, relations: ['chat'] });
    }

    async getUserDocuments(userId: number): Promise<Document[]> {
        return this.documentsRepository.find({ where: { userId }, relations: ['chat'] });
    }

}
