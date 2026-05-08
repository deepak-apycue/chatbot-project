import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtService: JwtService
    ) { }

    async getAllUser(): Promise<User[]> {
        const allUser = await this.userService.findAll()
        return allUser;
    }

    async signup(signUpData: { username: string; email: string; password: string }): Promise<{ message: string }> {
        const { username, email, password } = signUpData;

        const existingUser = await this.userService.findOne({ email, username })
        if (existingUser) {
            throw new BadRequestException("Email Already exits")
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const newUser = await this.userService.createUser({
            username,
            email,
            password: hashPassword
        })

        return {
            message: 'User Signup Successfully'
        }

    }

    async signin(signInData: {email: string, password: string}): Promise<{ username: string, token: string }> {
        const {email, password} = signInData

        const user = await this.userService.findOne({email})

        if(!user){
            throw new UnauthorizedException("Invalid credentials")
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if(!isPasswordMatch){
            throw new UnauthorizedException("Invalid credentials")
        }

        //token creation
        const token = this.jwtService.sign({
            sub: user.id,
            email: user.email
        })

        return {
            username: user.username,
            token: token
        }

    }
}
