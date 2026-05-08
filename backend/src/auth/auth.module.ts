import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './guard/auth.guard';
import { AuthResolver } from './auth.resolver';
import { APP_GUARD } from '@nestjs/core';


@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: "dvbedvbekjvnmsdvklmdveververgev",
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthResolver, {
    provide: APP_GUARD,
    useClass: JwtAuthGuard,
  }]
})
export class AuthModule { }
