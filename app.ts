import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'


const peopleAccount: PeopleAccount = new PeopleAccount(1,'Marcos', 10)
// peopleAccount.deposit()
// console.log(peopleAccount)
// peopleAccount.setName("Marcos vinicius")

// console.log(peopleAccount)
// console.log(peopleAccount.getName)
// const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
// companyAccount.deposit()

console.log(PeopleAccount)
peopleAccount.deposit()
