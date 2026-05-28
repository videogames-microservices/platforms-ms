import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize/dist/common/sequelize.decorators';
import { Platform } from './entities/platform.entity';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { UpdatePlatformDto } from './dto/update-platform.dto';

@Injectable()
export class PlatformsService {
  constructor(
    @InjectModel(Platform)
    private platformModel: typeof Platform,
  ) {}

  create(createPlatformDto: CreatePlatformDto) {
    return this.platformModel.create(createPlatformDto as any);
  }

  findAll() {
    return this.platformModel.findAll();
  }

  findOne(id: number) {
    return this.platformModel.findByPk(id);
  }

  update(id: number, updatePlatformDto: UpdatePlatformDto) {
    return this.platformModel.update(updatePlatformDto as any, { where: { id } });
  }

  remove(id: number) {
    return this.platformModel.destroy({ where: { id } });
  }
}
