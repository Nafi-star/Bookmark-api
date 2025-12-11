import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { BookModule } from './bookmak/book.module';

@Module({
  imports: [AuthModule, BookModule],
})
export class AppModule {}
