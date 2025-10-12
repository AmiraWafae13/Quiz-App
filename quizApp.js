// ====== Global Variables ======
let randomNumber = Math.floor(Math.random() * 10);
let correctAnswers = 0;
let currentIndex = 1;
let countDownInterval ;


//Parametre 
let timerSetting = JSON.parse(localStorage.getItem("timerSetting"));
console.log(typeof(timerSetting));




// DOMs
const currentIndexSpan = document.getElementById("currentIndex");
const questionArea = document.getElementById("question_area");
const answersArea = document.getElementById("answers-area");
const submitBtn = document.querySelector(".submit_btn");
const verifieAnswer = document.getElementById("verifieAnswer");
const countDownDiv = document.getElementById("countdown");
const btn_area = document.querySelector(".btn_area");
const answers = document.getElementsByName("answer");
const TheRightAnswerSpan = document.getElementById("TheRightAnswer");




const request = new XMLHttpRequest();

const link = `Questions_JSON/${localStorage.getItem("link")}`;
console.log(link);


// ====== Main Functions ======
function getDataFromJSON(timerSetting) {
    console.log(timerSetting);

    if(link){
    request.open("GET", link, true);
    request.onload = function(){
        if(request.status=== 200){
            const questions = JSON.parse(request.responseText);
            console.log(questions);

        }else{
            console.error('error loading JSON');
        }
        
    }
    request.send();

    request.onreadystatechange = function () {
        if (request.status === 200 && request.readyState === 4) {
                let FieldName = document.querySelector(".field-name");
    console.log(typeof(FieldName));
    FieldName.innerHTML= localStorage.getItem("link").slice(0,-5) + " Questions";

            const questionsArray = JSON.parse(this.responseText);

            addQuestionData(questionsArray[randomNumber]);

            // if(timerSetting){
                createCountDown(30,10,timerSetting);
            // }

            submitBtn.onclick = () => {
                const rightAnswer = questionsArray[randomNumber].RightAnswer;
                checkAnswers(rightAnswer);

 

                currentIndex++;

                if(currentIndex<=10){

                    let next_btn = document.createElement("button");
                    next_btn.className = "Next-btn";
                    next_btn.textContent = "Next Question";
                    submitBtn.remove();
                    console.log(btn_area);
                    btn_area.appendChild(next_btn);

                    verifieAnswer.style.fontSize = "1rem";
                    if(verifieAnswer.innerHTML =='Wrong answer'){
                    console.log(verifieAnswer.innerHTML);
                    TheRightAnswerSpan.innerHTML = ` The right Answer is '${rightAnswer}'`;
                    verifieAnswer.style.color = "red";

                    }
                    else{
                    verifieAnswer.style.color = "green";
                    }


                    next_btn.onclick =  ()=>{
                TheRightAnswerSpan.innerHTML ='';
                questionArea.innerHTML ='';
                answersArea.innerHTML='';
                addQuestionData(questionsArray[randomNumber]);
                verifieAnswer.innerHTML =''; 
                // if(timerSetting){
                clearInterval(countDownInterval);
                createCountDown(30,10,timerSetting); 
                next_btn.remove();
                btn_area.appendChild(submitBtn);                       
                    }


                 
                }
                else{
                    localStorage.setItem("correctAnswer",JSON.stringify(correctAnswers));
                    window.location.href = "result.html";

                }

           
    };
        }

    };
}
}



function addQuestionData(question) {

    currentIndexSpan.innerHTML = currentIndex;
// console.log(question);
    // Create the question
    const questionElement = document.createElement("h4");
    questionElement.id = "questionName";
    questionElement.textContent = question.title;

    questionArea.appendChild(questionElement);



    


    for (let i = 1; i <= 4; i++) {
        const answerDiv = document.createElement("div");
        answerDiv.className = "answer";

        let inputRadio = document.createElement("input");
        inputRadio.type = "radio";
        inputRadio.name = "answer";
        inputRadio.id = `answer_${i}`;
        inputRadio.dataset.answer = question[`answer_${i}`];

        // Make the first answer checked by default
        if (i === 1) inputRadio.checked = true;

        let label = document.createElement("label");
        label.htmlFor = `answer_${i}`;
        label.textContent = question[`answer_${i}`];

        answerDiv.appendChild(inputRadio);
        answerDiv.appendChild(label);
        answersArea.appendChild(answerDiv);
    }
// verifieAnswer.innerHTML ='';





    // currentIndex++;
}


function checkAnswers(rightAnswer) {
    let selectedAnswer;


    for (let i = 0; i < 4; i++) {
        if (answers[i].checked) {
            selectedAnswer = answers[i].dataset.answer;
            break;
        }
    }

    if (selectedAnswer === rightAnswer) {
        verifieAnswer.innerHTML = "Correct answer";
        correctAnswers++;
    } else {
        verifieAnswer.innerHTML = "Wrong answer";
    }

    console.log("The correct answers: " + correctAnswers);
    console.log("Current random number: " + randomNumber);

    randomNumber++;
    console.log("Next random number: " + randomNumber);
}



function createCountDown(duration,count,timerSetting) {
    console.log(timerSetting);
// timerSetting = true;
if(timerSetting ==true){
        console.log(timerSetting);
    if(currentIndex<=10){
        let minutes,seconds;
        countDownInterval = setInterval(function() {
            minutes = parseInt(duration / 60);
            seconds=  parseInt(duration % 60);

            minutes = minutes<10 ?`0${minutes}`: minutes;
            seconds = seconds<10 ?`0${seconds}`: seconds;

            countDownDiv.innerHTML = `${minutes}:${seconds}`;

            if(--duration <0){
                clearInterval(countDownInterval);
                submitBtn.click();

            }
            
        }, 1000);
    }


}

}


// ====== Initialization ======
getDataFromJSON(timerSetting);



