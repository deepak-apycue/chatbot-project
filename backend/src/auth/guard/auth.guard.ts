import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { GqlExecutionContext } from "@nestjs/graphql";
import { JwtService } from "@nestjs/jwt";
import { IS_PUBLIC_KEY } from "../public.decorator";

@Injectable()
export class JwtAuthGuard implements CanActivate {

    constructor(private readonly jwtService: JwtService,
        private reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {

        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ])

        if(isPublic) {
            return true;
        }

        // const request = context.switchToHttp().getRequest(); this only works for REST API

        const ctx = GqlExecutionContext.create(context)

        const request = ctx.getContext().req;

        // console.log(request.headers)

        

        const authHeader = request.headers["authorization"];

        // console.log(authHeader)

        if (!authHeader) {
            return false;
        }

        const token = authHeader.split(" ")[1]

        // console.log(token.token)

        if (!token) {
            return false;
        }

        try {
            const payload = await this.jwtService.verifyAsync(token, { secret: "dvbedvbekjvnmsdvklmdveververgev" })

            // console.log(payload)

            request.user = {
                id: payload.sub,
                email: payload.email,
            };
        } catch (e) {
            return false;
        }

        return true;
    }
}