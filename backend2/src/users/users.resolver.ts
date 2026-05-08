import * as bcrypt from 'bcrypt';
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { CreateUserInput } from './dto/create-user.input';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'userByEmail', nullable: true })
  findOneByEmail(@Args('email') email: string): Promise<User | null> {
    return this.usersService.findOne({ email });
  }

  @Query(() => User, { name: 'userById', nullable: true })
  findOneById(@Args('id') id: number): Promise<User | null> {
    return this.usersService.findOneById({ id });
  }

  @Mutation(() => User)
  async createUser(@Args('input') input: CreateUserInput): Promise<User> {
    const hashedPassword = await bcrypt.hash(input.password, 10);
    return this.usersService.createUser({
      username: input.username,
      email: input.email,
      password: hashedPassword,
    });
  }
}
