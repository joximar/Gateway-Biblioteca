import { Module } from '@nestjs/common';
import { AuthorsModule } from './ms_client/authors/authors.module';
import { UsersModule } from './ms_client/users/users.module';
import { BooksModule } from './ms_client/books/books.module';

@Module({
  imports: [AuthorsModule, UsersModule, BooksModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
