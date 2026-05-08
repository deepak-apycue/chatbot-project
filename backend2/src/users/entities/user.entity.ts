import { Field, HideField, Int, ObjectType } from '@nestjs/graphql';
import { Chat } from 'src/chat/entities/chat.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class User {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field()
    @Column()
    username!: string;

    @Field()
    @Column()
    email!: string;

    @HideField()
    @Column()
    password!: string;

    @Field(() => [Chat])
    @OneToMany(() => Chat, (chat) => chat.user)
    chats!: Chat[];
}
