showResult();




function showResult(){
    let correctAnswers = localStorage.getItem("correctAnswer");
    // let result_area = document.getElementById("result_area");
    const observation = document.getElementById("Observation");
    console.log(observation);

    const Note = document.getElementById("note") ;


    Note.innerHTML = correctAnswers;  
    
    if(correctAnswers<=5){
    observation.innerHTML = "bad";
    }
    else if(correctAnswers=>5){
    observation.innerHTML = "good";
    }
    else if(correctAnswers>8){
    observation.innerHTML = "Excellent";
    }
}
// let tryAgain_btn = document.createElement("button");
// tryAgain_btn.className = "tryAgain_btn";



