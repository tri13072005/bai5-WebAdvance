class Animal {
    getClassName() {
        return "Class Animal";
    }
};

class Dog extends Animal {
    getClassName() {
        return "Class Dog";
    }

    callParentClassName() {
        return super.getClassName();
    }
}

var dog = new Dog();

console.log(dog.getClassName());     
console.log(dog.callParentClassName()); 
