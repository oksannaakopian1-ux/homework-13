
let choice = prompt('Welcome to the Quiz Game! Choose a topic:\n1. strings\n2. variable\n3. math');


let question;
let answer;


switch (choice ? choice.toLowerCase() : "") {
    case "1":
    case "strings":
        question = "რა ეწოდება ტექსტის სიგრძის გამოსათვლელ თვისებას JavaScript-ში?";
        answer = "length";
        break;
        
    case "2":
    case "variable":
        question = "რომელი საკვანძო სიტყვა (keyword) გამოიყენება მუდმივი (ცვლადის) გამოსაცხადებლად?";
        answer = "const";
        break;
        
    case "3":
    case "math":
        question = "რას დააბრუნებს Math.floor(4.9) ?";
        answer = "4";
        break;
        
    default:
        console.log("არასწორი არჩევანი! გთხოვთ აირჩიოთ სიიდან.");
}

if (question) {
    let userAnswer = prompt(question);
    
  
    if (choice === "3" || choice === "math") {
        if (Number(userAnswer) === Number(answer)) {
            console.log("სწორია! ყოჩაღ! 🎉");
        } else {
            console.log("სამწუხაროდ არასწორია. სწორი პასუხი იყო: " + answer);
        }
    } else {
        
        if (userAnswer && userAnswer.toLowerCase() === answer.toLowerCase()) {
            console.log("სწორია! ყოჩაღ! 🎉");
        } else {
            console.log("სამწუხაროდ არასწორია. სწორი პასუხი იყო: " + answer);
        }
    }
}