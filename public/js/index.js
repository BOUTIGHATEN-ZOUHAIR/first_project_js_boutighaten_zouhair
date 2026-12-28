
let database = []

class Account {
    constructor(name, email, age, password, balance) {
        this.name = name
        this.email = email
        this.age = age
        this.password = password
        this.balance = balance
        this.loan = 0
        this.investments = []
        this.history = []

    }

    addHistory(massage) {
        this.history.push(massage)
    }

    deposit(amount) {
        if (amount <= 0 || amount > 1000) {
            console.log("invalid depsit amount. ");
            return
        }
        this.balance += amount
        this.addHistory(`deposit: +${amount} DH`)
        console.log(`successfully deposited ${amount} DH`);

    }

    withdraw(amount) {
        if (amount <= 0 || amount > this.balance) {
            console.log("insufficient balance or invalid amount.")
            return
        }

        this.balance -= amount
        this.addHistory(`withdraw: -${amount} DH`)

        console.log(`successfully withdrawn ${amount} DH`)
    }

    takeLoan(amount) {
        let mmaxloan = this.balance * 0.20

        if (amount <= 0 || amount > mmaxloan || this.loan > 0) {
            console.log("invalid loan amount.");
            return
        }
        this.loen = amount
        this.balance += amount
        this.addHistory(`loan received: +${amount} DH`)

        console.log(` loan received: ${amount} DH`);

    }

    invest(amount) {
        if (amount <= 0 || amount > this.balance) {
            console.log("invalid investment amount");
            return
        }
        this.balance -= amount
        this.investments.push({
            amount: amount,
            remaining: amount * 1.20
        })
        this.addHistory(`investment: -${amount} DH`)
        console.log(`you invested ${amount} DH`);

    }

    showHistory() {
        if (amount <= 0 || amount > this.balance) {
            console.log("invalid investment amount.")
            return
        }

        this.balance -= amount

        this.investments.push({
            amount: amount,
            remaining: amount * 1.20
        })

        this.addHistory(`investment: -${amount} DH`)

        console.log(`you invested ${amount} DH`)
    }

    showHistory() {
        console.log("\n===== TRANSACTION HISTORY =====")

        if (this.history.length === 0) {
            console.log("no transactions yet.")
        }

        for (let transaction of this.history) {
            console.log(transaction)
        }
    }

}

// function signUP

function signUP() {
    let name = prompt("enter your full name: ")

    if (name === null || name.toLowerCase() === "exit")
        return

    let nameRegex = /^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/
    let nameLength = name.replaceAll(" ", "").length

    if (name !== name.trim() || !nameRegex.test(name) || nameLength < 5) {
        console.log("invalide name");
        alert("invalide name")
        return
    }

    let email = prompt("enter your email : ")
    if (email === null || email.toLowerCase() === "exit")
        return
    email = email.toLowerCase()

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email !== email.trim() || email.length < 10 || !emailRegex.test(email) || database.some(e => e.email === email)) {
        console.log("invalide email");
        alert("invalide email")
        return
    }
    let age = Number(prompt("enter your age :"))
    if (age === null || age.toLowerCase() === "exit")
        return
    if (!/^\d{1,2}$/.test(age)) {
        console.log("invalid age.")
        alert("invalid age.")
        return
    }
    let password = prompt("Creat your password:")
    if (password === null || password.toLowerCase() === "exit")
        return

    let specialCharacters = ["@", "#", "-", "+", "*", "/"]
    if (password !== password.trim() || password.includes(" ") ||
        password.length < 7 || !specialCharacters.some(c => password.includes(c))) {

        console.log("invalid password.");
        alert("invalid password.")
        return
    }

    let confirmPassword = prompt("confirm your password:")

    if (confirmPassword === null || confirmPassword.toLowerCase() === "exit")
        return

    if (password !== confirmPassword) {
        console.log("passwords do not match.")
        alert("passwords do not match.")
        return
    }

    let balance = Number(prompt("rnter your initial bank balance:"))

    if (!Number.isFinite(balance) || balance < 0) {
        console.log("invalid balance. ");
        alert("invalid balance.")
        return
    }

    let newAccount = new Account(name, email, age, password, balance)

    database.push(newAccount)
    console.log("acount created aucceflly.");
    alert("acount created aucceflly.")

}

// login
function login() {

    let email = prompt("enter your email:")
    if (email === null || email.toLowerCase() === "exit")
        return

    email = email.trim().toLowerCase()

    let account = database.find(user => user.email === email)
    if (!account) {
        console.log("email not found.")
        alert("email not found.")
        return
    }

    let password = prompt("enter your password:")

    if (password === null || password.toLowerCase() === "exit")
        return

    if (password !== account.password) {
        console.log("Iicorrect password.")
        alert("Iicorrect password.")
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
    alert(`pdated balance: ${account.balance} DH`)

    bankServices(account)
}

//  function for change password
function changePassword() {

    let email = prompt("enter your registered email:")
    if (email === null || email.toLowerCase() === "exit")
        return
    email = email.trim().toLowerCase()

    let account = database.find(user => user.email === email)
    if (!account) {
        console.log("account not found.");
        alert("account not found.")
        return
    }

    let oldPassword = prompt("enter your current password :")

    if (oldPassword === null || oldPassword.toLowerCase() === "exit")
        return
    if (oldPassword !== account.password) {
        console.log("incorrect password.");
        alert("incorrect password.")
        return
    }
    let newPassword = prompt("enter your password:")
    if (newPassword === null || newPassword.toLowerCase() === "exit")
        return

    let specialCharacters = ["@", "#", "-", "+", "*", "/"]

    if (
        newPassword !== newPassword.trim() ||
        newPassword.includes(" ") ||
        newPassword.length < 7 ||
        !specialCharacters.some(char => newPassword.includes(char))
    ) {
        console.log("invalid new password.")
        alert("invalid new password.")
        return
    }

    let confirmPassword = prompt("confirme your new password :")

    if (confirmPassword === nul || confirmPassword.toLowerCase() === "exit")
        return

    if (newPassword !== confirmPassword) {
        console.log("password do not match.");
        alert("password do not match.")
        return
    }

    account.password = newPassword
    console.log("password chaged successfully.");
    alert("password chaged successfully.")

}

function bankServices(account) {

    let active = true

    while (active) {
        alert(prompt(`
========= BANK SERVICES ========\n
\n
1. Logout\n
2. Withdraw Money\n
3. Deposit Money\n
4. Take a Loan\n
5. Invest\n
6. History
        `))

        let choice = prompt("choise a service:")
        if (choice === null || choice.toLocaleLowerCase() === "exit") {
            continue
        }
        switch (choice) {
            case "1":
                console.log("logged out successfully.");
                alert("logged out successfully.")
                active = false
                break;
            case "2": {

                let amount = Number(prompt("enter withdrawal amount:"))

                if (Number.isFinite(amount)) {
                    account.withdraw(amount)
                } else {
                    console.log("invalid amount.")
                    alert("invalid amount.")
                }

                break
            }

            case "3": {

                let amount = Number(prompt("enter deposit amount:"))

                if (Number.isFinite(amount)) {
                    account.deposit(amount)
                } else {
                    console.log("invalid amount.")
                    alert("invalid amount.")
                }

                break
            }

            case "4": {

                let amount = Number(prompt("enter loan amount:"))

                if (Number.isFinite(amount)) {
                    account.takeLoan(amount)
                } else {
                    console.log("invalid amount.")
                    alert("invalid amount.")
                }

                break
            }

            case "5": {

                let amount = Number(prompt("enter investment amount:"))

                if (Number.isFinite(amount)) {
                    account.invest(amount)
                } else {
                    console.log("invalid amount.")
                    alert("invalid amount.")
                }

                break
            }

            case "6":

                account.showHistory()
                break

            default:
                console.log("invalid choice.");
                alert("invalid choice.")
                break;
        }
        console.log(`current balance: ${account.balance} DH`);
        alert(`current balance: ${account.balance} DH`)
    }
}
let running = true

while (running) {
    alert(prompt(`
======== WELCOME TO OUR BANK ========\n
\n
1. Sign Up\n
2. Login\n
3. Change Password\n
4. Exit
    `))
    let choice = prompt("choose an option:")

    if (choice === null || choice.toLowerCase() === "exit") {
        continue
    }
    switch (choice) {
        case "1":
            signUP()
            break;
        case "2":
            login()
            break;
        case "3":
            changePassword()
            break;
        case "4":
            console.log("thank you for using our bank.");
            alert("thank you for using our bank.")
            running = false
            break;
        default:
            console.log("invalid choice.");
            alert("invalid choice.")
            break;
    }
}