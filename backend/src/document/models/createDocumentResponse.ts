import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class CreateDocumentResponse {
    @Field(() => ID)
    id!: number;

    @Field()
    content!: string;

    @Field()
    userId!: number;
}