import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-usre.dto';
import { UpdatedUser } from './dto/update-user.dto';

@Injectable()
export class UsersService {

    private userData = [
        {
            "id": 1,
            "name": "Leanne Graham",
            "email": "Sincere@april.biz",
            "role": "INTERN",
        },
        {
            "id": 2,
            "name": "Ervin Howell",
            "email": "Shanna@melissa.tv",
            "role": "INTERN",
        },
        {
            "id": 3,
            "name": "Clementine Bauch",
            "email": "Nathan@yesenia.net",
            "role": "ENGINEER",
        },
    ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            return this.userData.filter((data) => data.role == role)
        }
        return this.userData
    }

    findOne(id: number) {
        const user = this.userData.find((data) => data.id == id)

        if (!user) throw new NotFoundException('not found')

        return user
    }

    create(user: CreateUserDto) {
        const newUser = {
            id: this.userData.length + 1,
            ...user
        }
        this.userData.push(newUser)
        return this.userData
    }

    update(id: number, updatedUser: UpdatedUser) {
        this.userData = this.userData.map((data) => {
            if (data.id == id) {
                return { ...data, ...updatedUser }
            }
            return data
        })
        return this.userData
    }

    delete(id: number) {
        console.log('hai')
        this.userData = this.userData.filter((data) => data.id != id)
        return this.userData
    }

}
