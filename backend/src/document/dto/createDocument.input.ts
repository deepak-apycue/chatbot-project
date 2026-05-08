import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class CreateDocumentInput {
    @Field()
    content!: string;

    @Field()
    userId!: number;
}