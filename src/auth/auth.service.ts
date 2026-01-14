import { Injectable } from '@nestjs/common';
import NodeCryptoPlugin from '@otplib/plugin-crypto-node';
import { HashAlgorithm, ScureBase32Plugin, TOTP } from 'otplib';

@Injectable()
export class AuthService {
    private setups = new Map<string, string>();
    private secrets = new Map<string, string>();
    private issuer = 'AngelARVM';
    private label = 'POC:NESTJS';
    private algorithm: HashAlgorithm = 'sha1';
    private digits: 6 | 8 = 6;
    private period: number = 30;
    private authenticator: TOTP = new TOTP({
        issuer: this.issuer,
        label: this.label,
        crypto: new NodeCryptoPlugin(),
        base32: new ScureBase32Plugin(),
        algorithm: this.algorithm,
        digits: this.digits,
        period: this.period,
    });


    generateMfaSetup(userId: string) {
        const secret = this.authenticator.generateSecret();
        this.setups.set(userId, secret);
        const uri = `otpauth://totp/${this.label}?secret=${secret}&issuer=${this.issuer}&algorithm=${this.algorithm}&digits=${this.digits}&period=${this.period}`;

        return { uri };
    }

    async enableMfa(userId: string, token: string) {
        const secret = this.setups.get(userId);
        if (!secret) {
            return { valid: false, message: 'MFA not enabled' };
        }

        const isValid = await this.authenticator.verify(token, { secret });

        if (isValid) {
            this.secrets.set(userId, secret);
            this.setups.delete(userId);
        }
        return { valid: isValid };
    }

    async validateMfa(userId: string, token: string) {
        const secret = this.secrets.get(userId);
        if (!secret) {
            return { valid: false, message: 'MFA not enabled' };
        }

        const isValid = await this.authenticator.verify(token, { secret });
        return { valid: isValid };
    }
}
