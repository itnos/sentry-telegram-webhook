import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppHelper } from './app.helper';
import { AppService } from './app.service';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import * as path from 'path';

@Module({
  imports: [
    ConfigModule.forRoot(),
    WinstonModule.forRoot({
      transports: [
        new winston.transports.Console(),
        new winston.transports.File({
          dirname: path.join(__dirname, './../logs/debug/'), //path to where save loggin result
          filename: 'debug.log', //name of file where will be saved logging result
          level: 'debug',
          maxsize: 10 * 1024 * 1024, // rotate after 10 MB
          maxFiles: 3, // keep at most 3 files
          tailable: true, // current file keeps its name, older ones get 1, 2
        }),
        new winston.transports.File({
          dirname: path.join(__dirname, './../logs/info/'),
          filename: 'info.log',
          level: 'info',
          maxsize: 10 * 1024 * 1024, // rotate after 10 MB
          maxFiles: 3, // keep at most 3 files
          tailable: true, // current file keeps its name, older ones get 1, 2
        }),
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService, AppHelper],
})
export class AppModule {}
