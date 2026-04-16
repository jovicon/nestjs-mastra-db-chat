import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { MastraModule } from '../mastra/mastra.module';

@Module({
  imports: [MastraModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
