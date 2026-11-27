// array destruction
//problem statement 
// dost restaurant mein gaye, bill 3600 aaya, 4 log hain aur 10% tip dena
// hai. Har banda kitna dega?
const [, , total, people, tipPercent = 0] = process.argv;

if(!people == !total)
{
      console.log('please enter the people and total Bill')
}

const bill = Number(total);
const tip = (bill * Number(tipPercent)) / 100;
const grand = bill + tip;
console.log(`Bill: Rs ${bill}`);
console.log(`Tip:  Rs ${tip}`);
console.log(`Total: Rs ${grand}`);
console.log(`Har banda: Rs ${Math.ceil(grand / Number(people))}`)