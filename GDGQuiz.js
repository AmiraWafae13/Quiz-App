  const GDGQuizRequest = new XMLHttpRequest();

    function GDGQuiz(){
    GDGQuizRequest.open("GET", "Questions_JSON/GDG.json", true);
    GDGQuizRequest.send();


    GDGQuizRequest.onreadystatechange = function () {
        if (GDGQuizRequest.status === 200 && GDGQuizRequest.readyState === 4) {
                let Link = `GDG.json`;
                localStorage.setItem("link",Link);
                location.href="Questions.html";

                

        }
    }
    }