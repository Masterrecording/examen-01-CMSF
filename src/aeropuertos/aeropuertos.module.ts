import { Module } from '@nestjs/common';
import { AeropuertosController } from './aeropuertos.controller';
import { AeropuertosService } from './aeropuertos.service';

@Module({
  controllers: [AeropuertosController],
  providers: [AeropuertosService]
})
export class AeropuertosModule {}
