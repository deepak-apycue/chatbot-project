import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from 'src/users/entities/user.entity';
import { JwtAuthGuard } from './guard/auth.guard';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}

    @UseGuards(JwtAuthGuard)
    @Get('all')
    getAllUsers() : Promise<User[]>{
        return this.authService.getAllUser()
    }

    @Post('signup')
    @HttpCode(HttpStatus.CREATED)
    async signup(@Body() signUpData: { username: string; email: string; password: string }) : Promise<{ message: string }> {
        return this.authService.signup(signUpData)
    }

    @Post('signin')
    @HttpCode(HttpStatus.OK)
    async signin(@Body() signInData: {email: string, password: string}): Promise<{ username: string, token: string }> {
        return this.authService.signin(signInData)
    }

}
