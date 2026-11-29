class Coffee {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 15000 : 22000;
    }

    describe() {
        return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class Tea {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 12000 : 18000;
    }

    describe() {
        return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class DrinkFactory {
    createDrink(type, name, size) {
        if (size !== "small" && size !== "large") {
            throw new Error("Invalid size!");
        }

        type = type.toLowerCase();

        if (type === "coffee") {
            return new Coffee(name, size);
        } else if (type === "tea") {
            return new Tea(name, size);
        } else {
            throw new Error("Unknown drink type!");
        }
    }
}

class OrderManager {
    constructor() {
        if (OrderManager.instance) {
            return OrderManager.instance;
        }

        this.orders = [];
        OrderManager.instance = this;
    }

    addOrder(drink) {
        this.orders.push(drink);
    }

    printReceipt() {
        let subtotal = 0;

        this.orders.forEach(drink => {
            console.log(drink.describe());
            subtotal += drink.price;
        });

        let diskon = 0;

        if (this.orders.length >= 2) {
            diskon = subtotal * 0.1;
        }

        const totalBayar = subtotal - diskon;

        console.log(`Total pesanan: ${this.orders.length}`);
        console.log(`Subtotal: Rp${subtotal}`);
        console.log(`Diskon (10%): Rp${diskon}`);
        console.log(`Total bayar: Rp${totalBayar}`);
    }
}

const factory = new DrinkFactory();

const m1 = new OrderManager();
const m2 = new OrderManager();

console.log("Singleton valid:", m1 === m2);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
    factory.createDrink("juice", "Mango", "small");
} catch (e) {
    console.log("Error:", e.message);
}

try {
    factory.createDrink("tea", "Lemon", "medium");
} catch (e) {
    console.log("Error:", e.message);
}

m1.printReceipt();