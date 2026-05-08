import { Field, ID, ObjectType } from "@nestjs/graphql";
import { Document } from "src/document/entities/document.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@ObjectType()
@Entity()
export class Chat {

    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field()
    @Column()
    title!: string;

    @Field()
    @Column()
    userId!: number;
    
    @Field(() => User)
    @ManyToOne(() => User, (user) => user.chats)
    user!: User;

    @Field(() => [Document], { nullable: true })
    @OneToMany(() => Document, (document) => document.chat, { nullable: true })
    documents!: Document[];
}