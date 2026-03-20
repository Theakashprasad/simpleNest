import { CreateUserDto } from "./create-usre.dto";
import { PartialType } from '@nestjs/mapped-types'

export class UpdatedUser extends PartialType(CreateUserDto) { }