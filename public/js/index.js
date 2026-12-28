let database = []

class Account {
    constructor(name, email, age, password, balance) {
        this.name = name
        this.email = email
        this.age = age
        this.password = password
        this.balance = balance

    }

    addHistory(massage) {

    }

    deposit(amount) {

    }

    withdraw(amount) {

    }

    takeLoan(amoumt) {

    }

    invest(amount) {

    }

    showHistory() {

    }
}

// function signUP

function signUP(params) {
    let name = prompt("enter your full name: ")

    if (name === null || name.toLowerCase() === "exit")
        return

    let nameRegex = /^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/
    let nameLength = name.replaceAll(" ", "").length

    if (name !== name.trim() || !nameRegex.test(name || name.length < 5)) {
        console.log("invalide name");
        return
    }

    let email = prompt("enter your email : ")
    if (email === null || email.toLowerCase() === "exit")
        return
    email = email.toLowerCase()

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email !== email.trim() || email.length < 10 || !emailRegex.test(email) || database.some(e => e.email === email)) {
        console.log("invalide email");
        return
    }
    let age = Number(prompt("enter your age :"))
    if (age === null || age.toLowerCase() === "exit")
        return
    if (!/^\d{1,2}$/.test(age)) {
        console.log("Invalid age.")
        return
    }
    let password = prompt("creat your password:")
    if (password === null || password.toLowerCase() === "exit")
        return

    let specialCharacters = ["@", "#", "-", "+", "*", "/"]
    if (password !== password.trim() || password.includes(" ") ||
     password.length < 7 || !specialCharacters.some(c => password.includes(c))) {

        console.log("invalid password.");
        return  
    }
    
     let confirmPassword = prompt("Confirm your password:")

    if (confirmPassword === null || confirmPassword.toLowerCase() === "exit") return

    if (password !== confirmPassword) {
        console.log("Passwords do not match.")
        return
    }
}