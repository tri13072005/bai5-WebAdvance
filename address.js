class House{
    constructor(address){
        this.address = address;
    }
}

class Apartment extends House{
    constructor(address, floor){
        super(address);
        this.floor = floor;
    }


    showAdress(){
        console.log(`Address: ${this.address}`);
    }

    showFloor(){    
        console.log(`Floor: ${this.floor}`);
    }
}

let a1 =  new Apartment("97 Thanh Thai", 6);
a1.showAdress();
a1.showFloor();