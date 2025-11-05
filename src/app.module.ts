import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';

//cONFIGURANDO CONFIGMODULE PARA VARIABLES DE ENTORNO
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // otros módulos
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


