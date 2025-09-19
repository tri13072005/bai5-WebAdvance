class MyClass {
    a=1;          //public field
    #b=2; //private field
    static #c=3; //private static field


    inB() {
        this.#b++;
        console.log(this.#b);
    }
}


const m = new MyClass();
m.inB();

class YourClass  {
    #x=10;

    incx() {
        this.#x++;
        console.log(this.#x);
    }

    set #setX(x) {
        this.#x = x;
    }

    get #getX() {
        return this.#x;
    }

}

    const n = new YourClass();
    n.incx();
