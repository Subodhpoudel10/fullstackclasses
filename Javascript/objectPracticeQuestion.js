const product = {
    productName: "Laptop",
    price: 1200,
    category: "Electronics",
}
product.brand = "Dell"; // Adding a new property for brand
console.log("after add brand",product); // Output: { productName: 'Laptop', price: 1200, category: 'Electronics', brand: 'Dell' }
product.price = 1100; // Updating the price of the product
console.log("after update price",product); // Output: { productName: 'Laptop', price: 1100, category: 'Electronics', brand: 'Dell' }
product.category = "Computers"; // Updating the category of the product
console.log("after update category",product); // Output: { productName: 'Laptop', price: 1100, category: 'Computers', brand: 'Dell' }
delete product.brand; // Deleting the brand property from the product object
console.log("after delete brand",product); // Output: { productName: 'Laptop', price: 1100, category: 'Computers' }

//Property checking
const book = {
    title: "JavaScript: The Good Parts",
    author: "John Resig",
    price: 25,
}
console.log("Does the book object have the 'author' property?", book.hasOwnProperty('author'));
console.log("Does the book object have the 'publisher' property?", book.hasOwnProperty('publisher'));
console.log("Does the book object have the 'price' property?", book.hasOwnProperty('price'));


//Rectangle calculator
const rectangle = {
    length: 10,
    breadth: 5,
    area: function () {
        return this.length * this.breadth;
    },
    calculatePerimeter: function () {
        return 2 * (this.length + this.breadth);
    }
}
console.log("Area of the rectangle:", rectangle.area());
console.log("Perimeter of the rectangle:", rectangle.calculatePerimeter());

//Display keys and values
const mobile = {
    brand: "Samsung",
    model: "Galaxy S21",
    price: 799,
    color: "Phantom Gray",
}
for (const key in mobile) {
    // console.log(Object.values(mobile[key])); // Output: brand, model, price, color
    if (mobile.hasOwnProperty(key)) {
        console.log(`${key}: ${mobile[key]}`); // Output: brand: Samsung, model: Galaxy S21, price: 799, color: Phantom Gray
    }
}; 