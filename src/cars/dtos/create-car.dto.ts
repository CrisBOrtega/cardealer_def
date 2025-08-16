import {IsString} from 'class-validator';

export class CreateCarDto{

  @IsString({
    message: 'brand debe ser string',
  })
  readonly brand  :string;

  @IsString()
  readonly model:string;
}