import { faker, Faker } from "@faker-js/faker";

export class randomDataUtil{

    static getFirstName(){
        return faker.person.firstName();
    }
    
    static getLastName(){
        return faker.person.lastName();
    }
    
    static getEmail(){
        return faker.internet.email();
    }

    static getPhone(){
        return faker.phone.number();
    }

    static getPassword(){
        return faker.internet.password();
    }

}