class Person {
    constructor(name, cmnd, age, phone) {
        this.name = name;
        this.cmnd = cmnd;
        this.age = age;
        this.phone = phone;
    }

    khaibao() {
        console.log(`Name: ${this.name}, CMND: ${this.cmnd}, Age: ${this.age}, Phone: ${this.phone}`);    
    }

}

const p1 = new Person("Nguyen Don Tri", "123456789", 20, "0123456789");
p1.khaibao();