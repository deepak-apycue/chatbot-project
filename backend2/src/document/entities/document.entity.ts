import { Field, ID, ObjectType } from "@nestjs/graphql";
import { Chat } from "src/chat/entities/chat.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@ObjectType()
@Entity()
export class Document {
    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field()
    @Column('text')
    content!: string;

    @Field()
    @Column()
    userId!: number;

    @Field(() => Chat, { nullable: true })
    @ManyToOne(() => Chat, (chat) => chat.documents, { nullable: true })
    chat!: Chat;
}