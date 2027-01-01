const student = {
    name: "John Doe",
    age: 20,
    major: "Computer Science",
    address: "Kathmandu, Nepal",
    courses: ["Web Development", "Data Structures", "Algorithms"],
    semester: 4,
}
console.log(student); // Output: { name: 'John Doe', age: 20, major: 'Computer Science', address: 'Kathmandu, Nepal', courses: ['Web Development', 'Data Structures', 'Algorithms'], semester: 4 }
console.log(Object.keys(student)); // Output: ['name', 'age', 'major', 'address', 'courses', 'semester']
console.log(Object.values(student)); // Output: ['John Doe', 20, 'Computer Science', 'Kathmandu, Nepal', ['Web Development', 'Data Structures', 'Algorithms'], 4]


const mobile = {
    brand: "Samsung",
    model: "Galaxy S21",
    price: 799,
    color: "Phantom Gray",
}
console.log("Original Mobile Information:", mobile); // Output: { brand: 'Samsung', model: 'Galaxy S21', price: 799, color: 'Phantom Gray' }
mobile.price = 699; // Updating the price of the mobile
mobile.color = "Black"; // Updating the color of the mobile
mobile.storage = "128GB"; // Adding a new property for storage
console.log("Updated Mobile Information:", mobile); // Output: { brand: 'Samsung', model: 'Galaxy S21', price: 699, color: 'Black', storage: '128GB' }


const employee = {
    name: "Jane Smith",
    position: "Software Engineer",
    basicSalary: 60000,
    bonus: 5000,
    taxRate: 0.2,
}
let totalSalary = employee.basicSalary + employee.bonus - (employee.basicSalary + employee.bonus) * employee.taxRate;
console.log(`Total Salary of ${employee.name}: $${totalSalary}`); // Output: Total Salary of Jane Smith: $52000

const person = {
    firstName: "Alice",
    lastName: "Johnson",
    age: 30,
    fullName: function() {
        return `${this.firstName} ${this.lastName}`;
    },
}
console.log(person.fullName()); // Output: Alice Johnson

const product = {
    productName: "Laptop",
    brand: "Dell",
    price: 1200,
    quantity: 5,
}
let totalCost = product.price * product.quantity;
console.log(`Total Cost of ${product.productName}: $${totalCost}`); // Output: Total Cost of Laptop: $6000
product.quantity = 3; // Updating the quantity of the product
totalCost = product.price * product.quantity;
console.log(`Updated Total Cost of ${product.productName}: $${totalCost}`); // Output: Updated Total Cost of Laptop: $3600