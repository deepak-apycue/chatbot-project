import { Module } from '@nestjs/common';
import { DocumentController } from './document.controller';
import { DocumentService } from './document.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentResolver } from './document.resolver';
import { Document } from './entities/document.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Document])
  ],
  controllers: [DocumentController],
  providers: [DocumentService, DocumentResolver]
})
export class DocumentModule {}
