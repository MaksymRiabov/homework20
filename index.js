// Завдання 1. Інформація про курс
const course = {
  title: 'JavaScript',
  teacher: 'Inna',
  students: ['Andrii', 'Tetiana', 'Maria', 'Borys'],
  isActive: true,
  details: { duration: 60, level: 'Beginner', format: 'Online' },
};

console.log(course.title, course.teacher);

console.log(course.details.duration);
console.log(course['details']['duration']);

course.students.push('Oleksandr', 'Anna');
console.log(course['students']);

course['isActive'] = false;
console.log(course['isActive']);

course['price'] = 5000;
console.log(course['price']);

course.details.startDate = '01.01.2027';
console.log(course['details']);

delete course.details.format;
console.log(course);

// Завдання 2. Об'єкт користувача
const name = 'Iryna',
  age = 31,
  city = 'Kharkiv',
  email = 'irynairyna@gmail.com';

const user = {
  name,
  age,
  city,
  email,
  getInfo() {
    return `${this.name} is ${this.age} years old and lives in ${this.city}`;
  },
};

console.log(user.getInfo());

// Завдання 3. Управління замовленням
const order = {
  id: 101,
  customer: 'John',
  products: [
    { name: 'Laptop', price: 1200, quantity: 1 },
    { name: 'Mouse', price: 30, quantity: 2 },
    { name: 'Keyboard', price: 80, quantity: 1 },
  ],
  status: 'pending',
  addProduct(name, price, quantity) {
    this.products.push({ name, price, quantity });
  },
  changeStatus(newStatus) {
    this.status = newStatus;
  },
  getTotalPrice() {
    let sum = 0;
    for (let i = 0; i < this.products.length; i++) {
      sum = sum + this.products[i].price * this.products[i].quantity;
    }
    return sum;
  },
};

order.addProduct('Router', 120, 1);
order.changeStatus('delivered');
console.log(order);
console.log(order.getTotalPrice());

// Завдання 4. Перебір властивостей об'єкта
const employee = {
  firstName: 'Anna',
  lastName: 'Smith',
  position: 'Developer',
  salary: 3000,
  department: 'IT',
};

for (const key in employee) {
  console.log(key);
}

for (const value in employee) {
  console.log(employee[value]);
}

const allKeys = Object.keys(employee);
console.log(allKeys);

const allValues = Object.values(employee);
console.log(allValues);

const allEntries = Object.entries(employee);
console.log(allEntries);

// Завдання 5. Власні та успадковані властивості
const vehicle = {
  wheels: 4,
  fuel: 'petrol',
  maxSpeed: 200,
};

const car = Object.create(vehicle);
console.log(car);

car.brand = 'Mazda';
car.model = 'CX-90';

for (const key in car) {
  console.log(key, car[key]);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key, car[key]);
  }
}

console.log(car.hasOwnProperty('wheels'));

// Завдання 6. Налаштування властивостей об'єкта
const account = {
  username: 'developer',
  balance: 1500,
};

Object.defineProperty(account, 'role', {
  value: 'admin',
  writable: false,
  configurable: false,
  enumerable: false,
});

console.log(account);

console.log(Object.keys(account));

account.role = 'user';
console.log(account);

delete account.role;
console.log(account);

console.log(Object.getOwnPropertyDescriptors(account));
