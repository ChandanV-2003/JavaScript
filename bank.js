function BankAccount(aNumber, aName, aBalance){
    // this = {};
    this.accountNumber = aNumber;
    this.accountHolder = aName;
    this.balance = aBalance;
    // return this;
}
BankAccount.prototype.getBalance = function(){
    return `${this.accountHolder} has balance of INR ${this.balance}`;
}

BankAccount.prototype.displayAccountInfo = function(){
    return `${this.accountNumber} - ${this.accountHolderName} - INR ${this.balance}`;
}

BankAccount.prototype.deposit = function(amount){
    if(amount < 0) {
        return 'amount should be a positive number'
    } else {
        this.balance += amount;
        return this.balance;
    }
}

BankAccount.prototype.withdraw = function(amount){
    if(amount > this.balance){
        return 'insufficient balance'
    } else {
        this.balance -= amount;
        return this.balance;
    }
}

const c1 = new BankAccount('SBI123', 'jeevan', 1000);
console.log(c1);
console.log(c1.getBalance());
console.log(c1.displayAccountInfo());
console.log(c1.deposit(100));
console.log(c1.getBalance());
console.log(c1.withdraw(200));
console.log(c1.getBalance());

const c2 = new BankAccount('SBI124', 'preetam', 1500);
console.log(c2);
console.log(c2.getBalance());
console.log(c2.displayAccountInfo());
console.log(c2.deposit(100));
console.log(c2.getBalance());
console.log(c2.withdraw(200));
console.log(c2.getBalance());
