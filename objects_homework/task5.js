
const users = [
    {
        name: "Ілля",
        email: "illiahavrylenko@college.udhtu.edu.ua",
        age: 25
    },
    {
        name: "Іван",
        email: "ivan@gmail.com",
        age: 25
    },
    {
        name: "Марія",
        email: "maria@gmail.com",
        age: 22
    }
];

for (const { name, email, age } of users) {
    console.log(name);
    console.log(email);
    console.log(age);
}
