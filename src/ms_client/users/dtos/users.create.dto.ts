import { IsBoolean, IsEmail, IsIn, IsOptional, IsString } from "class-validator";

export class UsersCreateDTO{

    @IsString()
    name:string

    @IsEmail()
    email:string

    @IsString()
    @IsIn(['alumno', 'docente'])
    tipo:string

    @IsBoolean()
    @IsOptional()
    isActive:boolean
}
