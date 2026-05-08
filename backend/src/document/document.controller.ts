import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { DocumentService } from './document.service';
import { CreateDocumentResponse } from './models/createDocumentResponse';

@Controller('document')
export class DocumentController {

    constructor(private readonly documentService: DocumentService) { }

    @Get('all')
    async getDocuments() : Promise<any> {
        return this.documentService.getDocuments();
    }

    @Get('id')
    async getUserDocuments(@Body() body: { id: number }) : Promise<any> {
        return this.documentService.getDocumentById(body.id);
    }

    @Post('create')
    async createDocument(@Body() body: { content: string; userId: number }) : Promise<CreateDocumentResponse> {
        return this.documentService.createDocument(body.content, body.userId);
    }

    @Delete('delete')
    async deleteDocument(@Body() body: { id: number }) : Promise<any> {
        return this.documentService.deleteDocument(body.id);
    }


}
