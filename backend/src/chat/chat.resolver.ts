import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ChatService } from './chat.service';
import { Chat } from './entities/chat.entity';
import { CreateChatResponse } from './models/createChatResponse';
import { CreateChatInput } from './dto/createChat.input';

@Resolver(() => Chat)
export class ChatResolver {

    constructor(private readonly chatService: ChatService) { }

    @Query(() => [Chat])
    async allChats(@Args('userId', { type: () => Int }) userId: number): Promise<Chat[]> {
        return this.chatService.getUserChats(userId);
    }

    @Mutation(() => CreateChatResponse)
    async createChat(
        @Args('data') input: CreateChatInput,
        @Context() context : any,
    ): Promise<CreateChatResponse> {
        const userId = context.req.user?.id; // Assuming you have authentication middleware that sets req.user

        if (!userId) {
            throw new Error('Unauthorized');
        }

        if (!input.title) {
            throw new Error('Title is required');
        }
        return this.chatService.createChat(input.title, userId);
    }
}
