import jwt from "jsonwebtoken"
interface TokenPayload {
    id:string
}

export class AuthService{
    generateAccessToken(userId:string):string{
        return jwt.sign(
            {id:userId},
            process.env.JWT_ACCESS_SECRET as string,
            {expiresIn:"15m"}
        )
    }
    generateRefreshToken(userId:string):string{
        return jwt.sign(
            {id:userId},
            process.env.JWT_REFRESH_SECRET as string,
            {expiresIn:"7d"}
        )
    }

   verifyAccessToken(token:string):TokenPayload{
    return jwt.verify(
        token,
        process.env.JWT_ACCESS_SECRET as string
    ) as TokenPayload
   }
   verifyRefreshToken(token:string):TokenPayload{
    return jwt.verify(
        token,
        process.env.JWT_REFRESH_SECRET as string
    ) as TokenPayload
   }

}