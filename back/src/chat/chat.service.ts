import { Injectable } from '@nestjs/common';
import { MastraService } from '../mastra/mastra.service';

@Injectable()
export class ChatService {
  constructor(private mastraService: MastraService) {}

  chat(message: string) {
    return this.mastraService.chat(message);
  }
}
