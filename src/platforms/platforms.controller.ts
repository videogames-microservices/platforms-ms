import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PlatformsService } from './platforms.service';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { UpdatePlatformDto } from './dto/update-platform.dto';

@Controller()
export class PlatformsController {
  constructor(private readonly platformsService: PlatformsService) {}

  @MessagePattern({ cmd: 'createPlatform' })
  create(@Payload() createPlatformDto: CreatePlatformDto) {
    return this.platformsService.create(createPlatformDto);
  }

  @MessagePattern({ cmd: 'findAllPlatforms' })
  findAll() {
    return this.platformsService.findAll();
  }

  @MessagePattern({ cmd: 'findOnePlatform' })
  findOne(@Payload() id: number) {
    return this.platformsService.findOne(id);
  }

  @MessagePattern({ cmd: 'updatePlatform' })
  update(@Payload() updatePlatformDto: UpdatePlatformDto) {
    return this.platformsService.update(updatePlatformDto.id, updatePlatformDto);
  }

  @MessagePattern({ cmd: 'deletePlatform' })
  remove(@Payload() id: number) {
    return this.platformsService.remove(id);
  }
}
