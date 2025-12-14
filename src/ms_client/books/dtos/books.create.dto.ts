import { IsBoolean, IsNumber, IsString } from "class-validator"

export class BooksCreateDTO{

    @IsString()
    title : string

    @IsString()
    author : string

    @IsNumber()
    year : number

    @IsString()
    ISBN : string

    @IsNumber()
    stock : number

    @IsBoolean()
    isActive : boolean
}