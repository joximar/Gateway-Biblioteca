
import { PartialType } from "@nestjs/mapped-types";
import { IsNumber } from "class-validator";
import { UsersCreateDTO } from "./users.create.dto";

export class UsersUpdateDTO extends PartialType(UsersCreateDTO){}