// ====== Global Variables ======
let randomNumber = Math.floor(Math.random() * 10);
let correctAnswers = 0;
let currentIndex = 1;
let countDownInterval ;

const currentIndexSpan = document.getElementById("currentIndex");
const questionArea = document.getElementById("question_area");
const answersArea = document.getElementById("answers-area");
const submitBtn = document.querySelector(".submit_btn");
const verifieAnswer = document.getElementById("verifieAnswer");
const countDownDiv = document.getElementById("countdown");
const btn_area = document.querySelector(".btn_area");
const answers = document.getElementsByName("answer");
const TheRightAnswerSpan = document.getElementById("TheRightAnswer");
const choicesArea = document.getElementById("choices");




const request = new XMLHttpRequest();


    request.open("GET", "Questions_JSON/categories.json", true);
    request.send();

    request.onreadystatechange = function () {
        if (request.status === 200 && request.readyState === 4) {
            const categoriesArray = JSON.parse(this.responseText);




            //Create Categories links and open it 
            for (let index = 0; index <4; index++) {

                const categorie = categoriesArray[index];
                let CategorieName = categorie[`categorie_${index+1}`];



                let a =document.createElement("a");
                a.className= `categorie_${index+1}`;
                a.textContent = CategorieName;


                choicesArea.appendChild(a); 
                a.onclick =()=>{
                a.setAttribute("href","Questions.html");
                let Link = `${CategorieName}.json`;
                localStorage.setItem("link",Link);
                }




                
            }

        }
    }
