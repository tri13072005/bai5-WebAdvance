class shape {

    constructor(Width, Height) {
        this.Width = Width;
        this.Height = Height;
    }

    area() {
        return this.Width * this.Height;
    }

    perimeter() {
        return (this.Width + this.Height) * 2;
    }

    set Width(Width) {
        this.Width = Width;
    }
    get Width() {   
        return this.Width;
    }

    set Height(Height) {
        this.Height = Height;
    }

    get Height() {
        return this.Height;
    }
}

const s1 = new shape (20, 30);
console.log(`Area: ${s1.area()}`);
console.log(`Perimeter: ${s1.perimeter()}`);

s1.Width = 50;
s1.Height = 60;
console.log(`New Area: ${s1.area()}`);
console.log(`New Perimeter: ${s1.perimeter()}`);