import { PartialType } from "@nestjs/mapped-types";
import { BooksCreateDTO } from "./books.create.dto";
import { IsNumber } from "class-validator";

export class BooksUpdateDTO extends PartialType(BooksCreateDTO){
    @IsNumber()
    id: number;
}