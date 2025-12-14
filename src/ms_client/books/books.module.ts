import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [BooksController],
  imports:[
    ClientsModule.register([
      {
        name:'BOOKS-MS',
        transport:Transport.TCP,
        options:{
          host:envVars.BOOKS_MS_HOST,
          port:envVars.BOOKS_MS_PORT,
        }
      }
    ])
  ]
})
export class BooksModule {}
