import { BadRequestException, Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { AuthorsCreateDTO } from './dtos/authors.create.dto';
import { AuthorsUpdateDTO } from './dtos/authors.update.dto';

@Controller('authors')
export class AuthorsController {

    constructor (
        @Inject('AUTHORS-MS')
        private readonly clientAuthors : ClientProxy
    ){}

    //listar
    @Get()
    findAll(){
        return this.clientAuthors.send(
            {cmd:'authors.findAll'},{})
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }

    //buscar id
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.clientAuthors.send(
            {cmd:'authors.findOne'},{id})
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }

    //Crear
    @Post()
    create(@Body() authorsCreateDTO : AuthorsCreateDTO){
        return this.clientAuthors.send(
            {cmd:'authors.create'},authorsCreateDTO)
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }

    //actualizar
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id : number,
        @Body() authorsUpdateDTO : AuthorsUpdateDTO){
        return this.clientAuthors.send(
            {cmd:'authors.update'},authorsUpdateDTO)
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }


    //eliminar
    @Delete(':id')
    delete(
        @Param('id', ParseIntPipe) id : number){
        return this.clientAuthors.send(
            {cmd:'authors.delete'},{id})
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }
}
