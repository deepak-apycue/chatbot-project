import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class CreateChatInput {
    @Field()
    title!: string;
}