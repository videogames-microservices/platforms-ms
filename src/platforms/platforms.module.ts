import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize/dist/sequelize.module';
import { PlatformsService } from './platforms.service';
import { PlatformsController } from './platforms.controller';
import { Platform } from './entities/platform.entity';

@Module({
  imports: [SequelizeModule.forFeature([Platform])],
  controllers: [PlatformsController],
  providers: [PlatformsService],
})
export class PlatformsModule {}
