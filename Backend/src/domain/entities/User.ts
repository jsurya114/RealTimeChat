export type UserRole ="ADMIN"|"USER"

export class User{
    constructor(
        public readonly id:string,
        public readonly name:string,
        public readonly email:string,
        public readonly role:UserRole,
        public readonly password:string,
        public readonly profileImage?:string
    ){
        if(!email.includes("@")){
            throw new Error("Invalid email address")
        }
         if (!this.password || this.password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }
    }
    

}