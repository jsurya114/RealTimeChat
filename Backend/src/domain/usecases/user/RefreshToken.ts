import { AuthService } from "../../../application/services/AuthService.js";

export class RefreshToken{
    constructor(private authService:AuthService){}
    async execute(refreshToken:string):Promise<{accessToken:string}>{
        if(!refreshToken){
            throw new Error("Refresh token required")
        }
        const payload = this.authService.verifyRefreshToken(refreshToken)
        const newAccessToken = this.authService.generateAccessToken(payload.id)
        return{accessToken:newAccessToken}
    }
}