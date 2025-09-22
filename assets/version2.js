// ====== Global Variables ======
let randomNumber = Math.floor(Math.random() * 10);
let correctAnswers = 0;
let currentIndex = 1;
let countDownInterval ;

const currentIndexSpan = document.getElementById("currentIndex");
const questionArea = document.getElementById("question_area");
const answersArea = document.getElementById("answers-area");
const submitBtn = document.querySelector(".Next-btn");
const verifieAnswer = document.getElementById("verifieAnswer");
const countDownDiv = document.getElementById("countdown");



const request = new XMLHttpRequest();


// ====== Main Functions ======
function getDataFromJSON() {
    request.open("GET", "WebDev.json", true);
    request.send();

    request.onreadystatechange = function () {
        if (request.status === 200 && request.readyState === 4) {
            const questionsArray = JSON.parse(this.responseText);
            const numberOfQuestions = questionsArray.length;

            addQuestionData(questionsArray[randomNumber]);

            createCountDown(30,10);

            submitBtn.onclick = () => {
                const rightAnswer = questionsArray[randomNumber].RightAnswer;
                checkAnswers(rightAnswer);

                questionArea.innerHTML ='';
                answersArea.innerHTML='';

                currentIndex++;

                if(currentIndex<=10){
                addQuestionData(questionsArray[randomNumber]);
                verifieAnswer.innerHTML ='';   
                clearInterval(countDownInterval);
                createCountDown(30,10);                  
                }
                else{
                    localStorage.setItem("correctAnswer",JSON.stringify(correctAnswers));
                    window.location.href = "result.html";

                }

           
    };
        }

    };
}


function addQuestionData(question) {
    currentIndexSpan.innerHTML = currentIndex;

    // Create the question
    const questionElement = document.createElement("h4");
    questionElement.id = "questionName";
    questionElement.textContent = question.title;

    questionArea.appendChild(questionElement);


    // Create the answers container
    // const answersContainer = document.createElement("div");
    // answersContainer.className = "answers";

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

    const answers = document.getElementsByName("answer");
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



function createCountDown(duration,count) {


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


// ====== Initialization ======
getDataFromJSON();

