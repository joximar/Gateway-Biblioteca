import { Module } from '@nestjs/common';
import { AuthorsController } from './authors.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envVars } from 'src/config/envs.validator';
//resgistramos el cliente para microservicios a usar

@Module({
  controllers: [AuthorsController],
  imports:[
    ClientsModule.register([
      {
        name :'AUTHORS-MS',
        transport: Transport.TCP,
        options:{
          host:envVars.AUTHORS_MS_HOST,
          port:envVars.AUTHORS_MS_PORT,
        }
      }
    ])
  ]
})
export class AuthorsModule {}
