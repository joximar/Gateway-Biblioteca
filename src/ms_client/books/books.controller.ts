import { BadRequestException, Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { BooksCreateDTO } from './dtos/books.create.dto';
import { BooksUpdateDTO } from './dtos/books.update.dto';

@Controller('books')
export class BooksController {

    constructor (
        @Inject('BOOKS-MS')
        private readonly clientBooks : ClientProxy
    ){}

    //listar
    @Get()
    findAll(){
        return this.clientBooks.send(
            {cmd:'books.findAll'},{}
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    //buscar id
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.clientBooks.send(
            {cmd:'books.findOne'},
            {id}
        ).pipe(
            catchError ((err) => {throw new BadRequestException(err)})
        )
    }

    //crear
    @Post()
    create(@Body() booksCreateDTO : BooksCreateDTO){
        return this.clientBooks.send(
            {cmd:'books.create'},
            booksCreateDTO
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    //actualziar
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id : number,
        @Body() booksUpdateDTO : BooksUpdateDTO
    ){
        return this.clientBooks.send(
            {cmd: 'books.update'},
            booksUpdateDTO
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    //eliminar
    @Delete(':id')
    delete(
        @Param('id', ParseIntPipe) id:number
    ){
        return this.clientBooks.send(
            {cmd:'books.delete'},
            {id}
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }
}
