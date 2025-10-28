import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'supersecret',
        });
    }

    async validate(payload: any) {
        if (payload.userId) {
            return { id: payload.userId, name: payload.name, email: payload.email, role: payload.role, companyId: payload.companyId, companyName: payload.companyName };
        } else if (payload.startupId) {
            return { id: payload.startupId, name: payload.name, cnpj: payload.cnpj };
        }
    }
}
