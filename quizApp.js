

    let randomNumber = Math.floor(Math.random() * 10);
    let correctAnswers = 0;



    let currentIndexSpan = document.getElementById("currentIndex");
    let currentIndex = 1;



    let question_area = document.getElementById("question_area");
    let submitBtn = document.querySelector(".Next-btn");





    
let request = new XMLHttpRequest();

function getDataFromJSON(){
request.open("GET","WebDev.json",true);


request.send();
request.onreadystatechange = function(){
 if(request.status == 200 & request.readyState == 4){
    let QuestionsArray = JSON.parse(this.responseText);
    let NumberofQuestions = QuestionsArray.length;

    addQuestionData(QuestionsArray[randomNumber],currentIndex);





        submitBtn.onclick = () => {



    // Get the Right answer 
    let Rightanswer= QuestionsArray[randomNumber].RightAnswer;

    //check Answers 
    checkAnswers(Rightanswer); 



}
 

}   

}


}



function addQuestionData(Question){
    currentIndexSpan.innerHTML = currentIndex;
// console.log(Question);


    //create the Question 
    let question = document.createElement("h4");
    question.setAttribute("id","questionName");
    let questionTitle = document.createTextNode(Question.title) ; 
    question.appendChild(questionTitle);


    let answers = document.createElement("div");
    answers.className = "answers";


    for(let i=1; i<=4; i++){

        let div_answer = document.createElement("div");
        div_answer.className = "answer";

        let inputRadio = document.createElement("input"); 

        inputRadio.setAttribute("id","answer_1");
        inputRadio.setAttribute("type","radio");
        inputRadio.name = "answer";
        inputRadio.id = `answer_${i}`;
        inputRadio.dataset.answer = Question[`answer_${i}`];

        //Make the first answer checked 
        if(i ===1){
            inputRadio.checked =true;
        }

        let label = document.createElement("label");
        label.htmlFor = `answer_${i}`;


        let questionAnswer = document.createTextNode(Question[`answer_${i}`]) ; 
        label.appendChild(questionAnswer);

        answers.appendChild(div_answer);
        div_answer.appendChild(inputRadio);
        div_answer.appendChild(label);
        
    
   

    }

    question_area.appendChild(question);
    question_area.appendChild(answers);
    question_area.appendChild(answers);

        currentIndex++;


}

getDataFromJSON();

// createCountDown();
function createCountDown(){
    let countDown = document.getElementById("countdown");

    console.log(Date());
    let hours = document.createElement("span");
    hours.className = "hours";

    let minutes = document.createElement("span");
    minutes.className = "minutes";

    countDown.appendChild(hours);
    countDown.appendChild(minutes);
}
    let verifieAnswer = document.getElementById("verifieAnswer");

   function checkAnswers(RightAnswer){


    

    
    let selectedAnswer ;


    let answers = document.getElementsByName("answer");
    for(i=0 ;i<4 ;i++){
        // console.log(answers[i]);
        if(answers[i].checked){
            selectedAnswer = answers[i].dataset.answer;


        }
    }
            if(selectedAnswer ===RightAnswer){
            verifieAnswer.innerHTML = "Correct answer";
            correctAnswers ++;
        }
        else{
            verifieAnswer.innerHTML = "Wrong answer";   
        }


    console.log("the correct answers :"+correctAnswers);



    

console.log(randomNumber);
randomNumber++;
console.log(randomNumber);
   }