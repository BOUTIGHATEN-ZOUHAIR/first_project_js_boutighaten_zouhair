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
        console.log("invalid age.")
        return
    }
    let password = prompt("Creat your password:")
    if (password === null || password.toLowerCase() === "exit")
        return

    let specialCharacters = ["@", "#", "-", "+", "*", "/"]
    if (password !== password.trim() || password.includes(" ") ||
        password.length < 7 || !specialCharacters.some(c => password.includes(c))) {

        console.log("invalid password.");
        return
    }

    let confirmPassword = prompt("confirm your password:")

    if (confirmPassword === null || confirmPassword.toLowerCase() === "exit") return

    if (password !== confirmPassword) {
        console.log("passwords do not match.")
        return
    }

    let balance = Number(prompt("rnter your initial bank balance:"))

    if (!Number.isFinite(balance) || balance < 0) {
        console.log("invalid balance. ");
        return
    }

    let newAccount = new Account(name, email, age, password, balance)

    database.push(newAccount)
    console.log("acount created aucceflly.");

}

// login
function login() {

    let email = prompt("enter your email:")
    if (email === null || email.toLowerCase() === "exit") return

    email = email.trim().toLowerCase()

    let account = database.find(user => user.email === email)
    if (!account) {
        console.log("email not found.")
        return
    }

    let password = prompt("enter your password:")

    if (password === null || password.toLowerCase() === "exit") return

    if (password !== account.password) {
        console.log("Iicorrect password.")
        return
    }

    console.log(`welcome ${account.name}!`)
    console.log(`your balance: ${account.balance} DH`)

    account.investments.forEach(investment => {

        let profit = investment.amount * 0.20

        if (investment.remaining > 0) {

            let reward = Math.min(profit, investment.remaining)
            account.balance += reward
            investment.remaining -= reward

            account.addHistory(`investment reward: +${reward} DH`)
        }
    })

    if (account.loan > 0) {

        let repayment = Math.min(
            account.loan,
            account.loan * 0.10
        )

        account.balance -= repayment
        account.loan -= repayment

        account.addHistory(`loan repayment: -${repayment} DH`)
    }

    console.log(`pdated balance: ${account.balance} DH`)

    bankServices(account)
}
