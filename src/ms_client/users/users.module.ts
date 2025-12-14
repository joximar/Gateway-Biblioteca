import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [UsersController],
  imports:[
      ClientsModule.register([
        {
          name : 'USERS-MS',
          transport : Transport.TCP,
          options:{
            host:envVars.USERS_MS_HOST,
            port:envVars.USERS_MS_PORT,
          }
        }
      ])
    ]
})
export class UsersModule {}
