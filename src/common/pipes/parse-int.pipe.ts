// common/pipes/parse-int.pipe.ts
import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntPipe implements PipeTransform {
  transform(value: any) {
    const parsed = Number(value);
    if (isNaN(parsed)) {
      throw new BadRequestException('Validation failed');
    }
    return parsed;
  }
}
