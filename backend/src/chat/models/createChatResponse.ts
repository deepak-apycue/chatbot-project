import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class CreateChatResponse {
    @Field(() => ID)
    id!: number;

    @Field()
    title!: string;

    @Field()
    userId!: number;
}