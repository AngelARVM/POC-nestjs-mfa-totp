import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('generate')
    generate(@Body('userId') userId: string) {
        return this.authService.generateMfaSetup(userId);
    }

    @Post('enable')
    enable(
        @Body('userId') userId: string,
        @Body('token') token: string,
    ) {
        return this.authService.enableMfa(userId, token);
    }

    @Post('validate')
    validate(@Body('userId') userId: string, @Body('token') token: string) {
        return this.authService.validateMfa(userId, token);
    }
}

