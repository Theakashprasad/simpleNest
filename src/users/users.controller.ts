import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdatedUser } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-usre.dto';
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }
    // @Get()
    // findAll() {
    //     return ['hsdsdsddddddai']
    // }

    @Get()
    findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        return this.usersService.findAll(role)
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id)
    }

    @Post()
    create(@Body(ValidationPipe) user: CreateUserDto) {
        return this.usersService.create(user)
    }

    @Patch(':id',)
    update(@Param('id', ParseIntPipe) id: number, @Body(ValidationPipe) updatedUser: UpdatedUser) {
        return this.usersService.update(id, updatedUser)
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        console.log('hai')
        return this.usersService.delete(+id)
    }

}
