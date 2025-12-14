import { BadRequestException, Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { UsersCreateDTO } from './dtos/users.create.dto';
import { UsersUpdateDTO } from './dtos/users.update.dto';

@Controller('users')
export class UsersController {

    constructor(
        @Inject('USERS-MS')
        private readonly clientUsers : ClientProxy
    ){}


    //listar
    @Get()
    findAll(){
        return this.clientUsers.send(
            {cmd:'users.findAll'},{})
            .pipe(
                catchError((err) => {throw new BadRequestException(err)})
            )
    }

    //buscar id
    @Get(':id')
    findOne(@Param('id') id:string){
        return this.clientUsers.send(
            {cmd: 'users.findOne'},{id}
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    //crear
    @Post()
    create(@Body() usersCreateDTO : UsersCreateDTO){
        return this.clientUsers.send(
            {cmd :'users.create'}, usersCreateDTO
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    //actualizar

    @Put(':id')
    update(
        @Param('id') id:string,
        @Body() usersUpdateDTO : UsersUpdateDTO
    ){
        return this.clientUsers.send(
            {cmd : 'users.update'},
            {id, ...usersUpdateDTO},
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }

    @Delete(':id')
    delete(
        @Param('id') id: string
    ){
        return this.clientUsers.send(
            {cmd:'users.delete'},{id}
        ).pipe(
            catchError((err) => {throw new BadRequestException(err)})
        )
    }
}
