//Task 1: Employee Login System:

let user_name = prompt("Enter UserName:");
let pass_word=prompt("Enter Password:");

if(user_name === "admin" && pass_word === "12345")
    {
    console.log("Login Successful");                       //Login Successful
} 
else{
    console.log("Invalid UserName or Password");  
}


//Task 2: E-Commerce Discount:

let amount=6500;
let discount=20;
let final_amount;

if(amount>=5000){
       let discount_amount = amount * discount/100;
       final_amount = amount-discount_amount;

        console.log("20% Discount Applied");               //20% Discount Applied
        console.log("Discount Amount:",discount_amount);   //1300
        console.log("Final Amount:",final_amount);         //5200
}
else
    {
        final_amount=amount;
        console.log("No Discount Applied");
        console.log("Final Amount:",final_amount);     
}


//Task 3: ATM Withdrawal:

let balance = 10000;
let withdraw=4000;

if(withdraw <= balance){
    balance=balance-withdraw;
    console.log("Transaction Success");                  //Transaction Success
    console.log("Balance:",balance)                      //6000
}
else{
    console.log("Insufficient Balance")
}


//Task 4: Student Grade System:

let mark = 87;

if(mark >=90){
    console.log("Grade A");
}
else if(mark >=80){
    console.log("Grade B");                           //Grade B
}
else if(mark>=70){
    console.log("Grade C");
}
else{
    console.log("Fail");   
}


//Task 5: Traffic Signal:

let signal="green";

switch(signal){

    case "red":
        console.log("Stop");
        break;

        case "yellow":
        console.log("Ready");
        break;

        case "green":
        console.log("Go");                           //Go
        break;

        default:
        console.log("Invalid");        
 }


//Task 6: Online Shopping Delivery Charge:

    let order_amount=750;
    let delivery;
    if(order_amount >=1000){
        delivery=0;
    }
    else{
        delivery=80;
    }

    let total=order_amount+delivery;
    console.log("Order Amount",order_amount);       //Order Amount:750
    console.log("Delivery:",delivery);              //Delivery:80
    console.log("Total:",total);                    //Total:830


//Task 7: User Age Verification:

    let age=prompt("Enter Your Age:");
    if(age>=18){
        console.log("Eligible to Vote");           //Eligible to vote  
        
    }else{
        console.log("Not Eligible to Vote");  
    }

//Task 8: Find Largest Number:
 
   let a=10;
   let b=20;
   let c=30;
   if(a>b && a>c){
    console.log("A is greater");
   }else if(b>c && b>c){
    console.log("B is greater");
   }
   else{
    console.log("C is Greater");                    //C is Greater
   }
   

//Task 9: Mobile Password:
 
let pin=prompt("Enter Your pin");
if(pin.length ===4){
    console.log("Login Success");                   //Login Success
}else{
    console.log("Invalid Pin");   
}


//Task 10: Product Stock:

 let stock=5;
 if(stock == 0){
    console.log("Out of Stock");
 }
 else{
    console.log("Available");                     //Available
 }


//Task 11: Employee Salary Bonus:

let salary=50500;
let bonus;

if(salary>50000){
    bonus=10000;
}
else if(salary > 30000)
{
    bonus=5000;
}
else{
    bonus=2000;
}
console.log("Your Bonus is:",bonus);                //Your Bonus is:10000


//Task 12: Electricity Bill:

let elect_unit = prompt("Enter the Unit");
let elect_bill;

if(elect_unit <=100){

     elect_bill=elect_unit * 2;
    console.log("The Charges Applied Are:",elect_bill); 
}
else if(elect_unit<=200){

    elect_bill=elect_unit * 4;
    console.log("The Charges Applied Are:",elect_bill);
}
else{
    elect_bill=elect_unit * 6;
    console.log("The Charges Applied Are:",elect_bill);           //The Charges Applied Are:1800
}


//Task 13: Movie Ticket Booking:


let ag_e=20;
let ticket_price;

if(ag_e < 5)
{
    ticket_price=0;
}
else if(ag_e<=18){
    ticket_price=100;
}
else{
    ticket_price=200;
}
console.log("The Ticket Price is:",ticket_price);              //The Ticket Price is:200


//Task 14: Hospital Token System:

let hos_token="Senior_citizen";

switch(hos_token){
    case "emergency":
        console.log("Token 1");
        break;

    case "Senior_citizen":
        console.log("Priority");                             //Priority
        break;

    case "Normal":
        console.log("Regular Queue");
        break;

    default:
        console.log("Invalid");      
}


//Task 15: Company Attendance:

let employee = "leave";

if(employee == "present"){
    console.log("Working"); 
}
else if(employee == "leave"){
        console.log("Leave Approved");                      //Leave Approved 
}
else{
        console.log("Salary Deduction"); 
}


//Task 16: Grocery Cart Total:

let rice=500;
let sugar=300;
let oil=250;
let to_tal=rice + sugar + oil;

if(to_tal > 1000){
   dis_count= to_tal *10 / 100;
   final_cart=to_tal-dis_count;
   console.log("The Total is:",to_tal);                   //The Total is:1050               
    console.log("Discount Amount:",dis_count);            //Discount Amount:105
    console.log("Final Amount:",final_cart);              //Final Amount:945
}


//Task 17: Array Task:

let products =["Laptop","Mouse","Keyboard","Monitor"];           
                                                              
for( let i=0;i<products.length;i++){                          //1 Laptop
                                                              //2 Mouse
    console.log( i+1,products[i]);                            //3 Keyboard  
}                                                             //4 Monitor


//Task 18: Employee Database:
let employees={
    name:"Rahul",
    role:"Developer",
    salary:50000
}                                                           //Rahul
for(let datas in employees){                                //Developer
    console.log(employees[datas]);                          //50000
}
    
    
 //Task 19: Type Casting:
 let x = Number("100");
 let y=Boolean("true");
 let z=String(200);
 
 console.log(x);                                      //100
 console.log(y);                                      //true
 console.log(z);                                      //200


 //Task 20: Banking Menu:

 let actions=3;
 switch(actions){
    case 1:
     console.log("Deposit");
     break;
     case 2:
     console.log("Withdraw");
     break;
     case 3:
     console.log("Balance");                         //Balance         
     break; 
     case 4:
     console.log("Exit");
     break;
     default:
    console.log("Invalid");
 }

 //Mini Project (Interview Level)
 //Employee Management System (Console):
     
       let employe =[{
        emp_name: "Priya",
        emp_role: "Full Stack Developer",
        emp_salary:50000,
        attendance: "Present"
       },
       {
        emp_name: "Praveen",
        emp_role: "Consulting Engineer",
         emp_salary:150000,

            }
    ];
       
       let options=2;
       switch(options){
        case 1:
            employe.push({
                  emp_name: "Nidhin",
                  emp_role: "test Engineer",
                  emp_salary:120000,

            });
            console.log("Details of Employees are added!")
            break;

            case 2:
                for(let emp of employe)
                {
                    console.log("Name:",emp.emp_name);                         //Name:Priya                    Name:Praveen
                    console.log("Role:",emp.emp_role);                        //Role:Full Stack Developer      Role:Consulting Engineer
                    console.log("Salary:",emp.emp_salary);                    //Salary:50000                   Salary:150000
                }
                break;

            case 3:
                for(let emp of employe){
                    if(emp.emp_salary > 50000){
                        console.log(emp.emp_name,"Your Bonus is 10000");
                    }
                    else{
                        console.log(emp.emp_name,"Your Bonus is 5000");
                    }
                }
                break;

            case 4:
                for(let emp of employe){
                    if(emp.attendance == "Present"){
                        console.log(`${emp.emp_name} - Working`);
                    }
                    else if (emp.attendance == "Leave") {
                        console.log(`${emp.emp_name} - Leave Approved`);
                    }
                    else{
                        console.log(`${emp.emp_name} - Salary Deduction`)
                    }
                }
                break;

            case 5:
                for (let emp of employe) {
                    console.log(emp.emp_name,"Salary is:",emp.emp_salary);
                    break;
                }

            case 6:
                console.log("Exit");
                break;
            
            default:
                console.log("Invaild Options");        

       }


