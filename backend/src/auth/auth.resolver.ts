import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { SignupInput } from './dto/signup.input';
import { SigninInput } from './dto/signin.input';
import { SignupResponse } from './models/signup-response.model';
import { SigninResponse } from './models/signin-response.model';
import { User } from 'src/users/entities/user.entity';
import { Public } from './public.decorator';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Mutation(() => SignupResponse)
  signup(@Args('data') input: SignupInput): Promise<SignupResponse> {
    return this.authService.signup(input);
  }
  @Public()
  @Mutation(() => SigninResponse)
  signin(@Args('data') input: SigninInput): Promise<SigninResponse> {
    return this.authService.signin(input);
  }

  @Query(() => [User], { name: 'allUsers' })
  getAllUsers(): Promise<User[]> {
    return this.authService.getAllUser();
  }
}
