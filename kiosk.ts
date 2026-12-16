
// KIOSK INVENTORY SYSTEM - TYPESCRIPT

// 1. Create Item Type
type Item = {
    name: string;
    price: number;
    quantity: number;
};

// 2. Add Item Function
function addItem(items: Item[], item: Item): Item[] {
    items.push(item);
    return items;
}

// 3. Sell Item Function
function sellItem(
    items: Item[],
    name: string,
    quantity: number
): { success: boolean; message: string } {

    const item = items.find(
        (product: Item): boolean => product.name === name
    );

    if (!item) {
        return {
            success: false,
            message: `${name} not found`
        };
    }

    if (quantity <= 0) {
        return {
            success: false,
            message: "Quantity must be positive"
        };
    }

    if (item.quantity < quantity) {
        return {
            success: false,
            message: `Not enough ${name} in stock`
        };
    }

    item.quantity -= quantity;

    return {
        success: true,
        message: `${quantity} ${name} sold successfully`
    };
}

// 4. Low Stock Function
function lowStock(items: Item[], limit: number): Item[] {
    return items.filter(
        (item: Item): boolean => item.quantity < limit
    );
}

// 5. Stock Value Function
function stockValue(items: Item[]): number {
    return items.reduce(
        (total: number, item: Item): number =>
            total + item.price * item.quantity,
        0
    );
}

// INITIAL INVENTORY
const inventory: Item[] = [
    { name: "Rice", price: 5000, quantity: 10 },
    { name: "Beans", price: 3500, quantity: 8 },
    { name: "Garri", price: 2000, quantity: 15 },
    { name: "Oil", price: 8000, quantity: 4 },
    { name: "Sugar", price: 4500, quantity: 6 }
];

// DISPLAY INITIAL INVENTORY
console.log("\n===== KIOSK INVENTORY =====");
console.log(inventory);

// TEST 1: ADD ITEM
console.log("\n===== ADD ITEM =====");

addItem(inventory, {
    name: "Salt",
    price: 1000,
    quantity: 20
});

console.log("Salt added:", inventory.length, "items");

addItem(inventory, {
    name: "Milk",
    price: 2500,
    quantity: 5
});

console.log("Milk added:", inventory.length, "items");

// TEST 2: SELL ITEM
console.log("\n===== SELL ITEM =====");

const sale1 = sellItem(inventory, "Rice", 2);
console.log(sale1.message);

const sale2 = sellItem(inventory, "Oil", 10);
console.log(sale2.message);

// TEST 3: LOW STOCK
console.log("\n===== LOW STOCK =====");

console.log("Items below 6:");
console.log(lowStock(inventory, 6).map(item => item.name));

console.log("Items below 10:");
console.log(lowStock(inventory, 10).map(item => item.name));

// TEST 4: STOCK VALUE
console.log("\n===== STOCK VALUE =====");

console.log("Total stock value:", stockValue(inventory));

console.log("Stock value again:", stockValue(inventory));

// FINAL INVENTORY
console.log("\n===== FINAL INVENTORY =====");
console.log(inventory);
