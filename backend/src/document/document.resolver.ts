import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DocumentService } from './document.service';
import { CreateDocumentResponse } from './models/createDocumentResponse';
import { CreateDocumentInput } from './dto/createDocument.input';
import { Document } from './entities/document.entity';

@Resolver(() => Document)
export class DocumentResolver {

    constructor(private readonly documentService: DocumentService) { }

    @Query(() => [Document], { name: 'documents' })
    getDocuments(): Promise<Document[]> {
        return this.documentService.getDocuments();
    }

    @Query(() => Document, { name: 'document', nullable: true })
    getDocumentById(@Args('id', { type: () => Int }) id: number): Promise<Document | null> {
        return this.documentService.getDocumentById(id);
    }

    @Query(() => [Document], { name: 'userDocuments' })
    getUserDocuments(@Args('userId', { type: () => Int }) userId: number): Promise<Document[]> {
        return this.documentService.getUserDocuments(userId);
    }

    //bhvhvu
    @Mutation(() => CreateDocumentResponse)
    async createDocument(@Args('data') input: CreateDocumentInput): Promise<CreateDocumentResponse> {
        if (!input.content || !input.userId) {
            throw new Error('Content and userId are required');
        }
        return this.documentService.createDocument(input.content, input.userId);
    }

    @Mutation(() => Boolean)
    async deleteDocument(@Args('id', { type: () => Int }) id: number): Promise<boolean> {
        await this.documentService.deleteDocument(id);
        return true;
    }
}
