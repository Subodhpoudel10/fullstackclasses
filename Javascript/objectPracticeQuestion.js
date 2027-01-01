const product = {
    productName: "Laptop",
    price: 1200,
    category: "Electronics",
}
product.brand = "Dell"; // Adding a new property for brand
console.log("after add brand", product); // Output: { productName: 'Laptop', price: 1200, category: 'Electronics', brand: 'Dell' }
product.price = 1100; // Updating the price of the product
console.log("after update price", product); // Output: { productName: 'Laptop', price: 1100, category: 'Electronics', brand: 'Dell' }
product.category = "Computers"; // Updating the category of the product
console.log("after update category", product); // Output: { productName: 'Laptop', price: 1100, category: 'Computers', brand: 'Dell' }
delete product.brand; // Deleting the brand property from the product object
console.log("after delete brand", product); // Output: { productName: 'Laptop', price: 1100, category: 'Computers' }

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

//Student Result Calculator
const student = {
    name: "John Doe",
    subjects: {
        math: 85,
        science: 90,
        english: 78,
        socialStudies: 88,
        generalKnowledge: 92,
    },
    // totalMarks: function () {
    //     return this.subjects.math + this.subjects.science + this.subjects.english + this.subjects.socialStudies + this.subjects.generalKnowledge;
    // }
    totalMarksusingloop: function () {
        let total = 0;
        for (const key in this.subjects) {
            if (this.subjects.hasOwnProperty(key)) {
                total += this.subjects[key];
            }
        }
        return total;
    },
    // calculatepercentage: function () {
    //     const totalMarks = this.totalMarksusingloop();
    //     const percentage = (totalMarks / 500) * 100;
    //     return percentage.toFixed(2);
    // },
    calculatepercentageusingloop: function () {
        let total = 0;
        for (const key in this.subjects) {
            if (this.subjects.hasOwnProperty(key)) {
                total += this.subjects[key];
                // total = (total / 500) * 100;
            }
        }
        total = (total / 500) * 100;
        return total.toFixed(2);
    },
    highestMarks: function () {
        let highest = 0;
        let subject = '';
        for (const key in this.subjects) {
            if (this.subjects.hasOwnProperty(key)) {
                if (this.subjects[key] > highest) {
                    highest = this.subjects[key];
                    subject = key;
                }
            }
        }
        return { subject, marks: highest };
    },
    lowestMarks: function () {
        let lowest = Infinity;
        let subject = '';
        for (const key in this.subjects) {
            if (this.subjects.hasOwnProperty(key)) {
                if (this.subjects[key] < lowest) {
                    lowest = this.subjects[key];
                    subject = key;
                }
            }
        }
        return { subject, marks: lowest };
},
    grade: function () {
        const percentage = this.calculatepercentageusingloop();
        if (percentage >= 90) {
            return 'A';
        } else if (percentage >= 80) {
            return 'B';
        } else if (percentage >= 70) {
            return 'C';
        } else {
            return 'D';
        }
    }
};


// console.log(`Total Marks of ${student.name}: ${student.totalMarksusingloop()}`); // Output: Total Marks of John Doe: 433
// console.log(`Percentage of ${student.name}: ${student.calculatepercentageusingloop()}%`); // Output: Percentage of John Doe: 86.60%
// const highest = student.highestMarks();
// console.log(`Highest Marks of ${student.name}: ${highest.marks} in ${highest.subject}`); // Output: Highest Marks of John Doe: 92 in generalKnowledge
// const lowest = student.lowestMarks();
// console.log(`Lowest Marks of ${student.name}: ${lowest.marks} in ${lowest.subject}`); // Output: Lowest Marks of John Doe: 78 in english
// console.log(`Grade of ${student.name}: ${student.grade()}`); // Output: Grade of John Doe: B


const students = {
    name: "John Doe",
    subjects: {
        math: 85,
        science: 90,
        english: 78,
        socialStudies: 88,
        generalKnowledge: 92,
    }
};

let total = 0;
let highest = 0;
let lowest = 100;

for (const key in students.subjects) {
    let marks = student.subjects[key];

    total = total + marks;

    if(marks > highest){
        highest = marks;
    }

    if(marks < lowest){
        lowest = marks;
    }
}

let percentage = total/5;

console.log("--------Student Result--------")
console.log("Student Name:", students.name)
console.log("Total Marks:", total)
console.log("Highest Marks:", highest)
console.log("Lowest Marks:", lowest)
console.log("Percentage:", percentage + "%")

