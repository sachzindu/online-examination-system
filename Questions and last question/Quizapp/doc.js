const questions=[{
    question:"which is the largest animal in the world",answers:[{
        text:"shark",correct:"false"
    },{
        text:"Blue whale",correct:"true"
    },{
        text:"Elephant",correct:"false"
    },{
        text:"Giraffe",correct:"false"
    }]
},{
    question:"which is the largest desert in the world",answers:[{
        text:"Sahara",correct:"true"
    },{
        text:"Kalahari",correct:"false"
    },{
        text:"Antarctica",correct:"false"
    },{
        text:"Gobi",correct:"false"
    }]
},{
    question:"which is the smallest continent in the world",answers:[{
        text:"Antarctica",correct:"false"
    },{
        text:"Australia",correct:"true"
    },{
        text:"Asia",correct:"false"
    },{
        text:"Africa",correct:"false"
    }]
},{
    question:"which is the largest land animal in the world",answers:[{
        text:"shark",correct:"false"
    },{
        text:"Blue whale",correct:"false"
    },{
        text:"Elephant",correct:"true"
    },{
        text:"Giraffe",correct:"false"
    }]
}];

const qElement=document.getElementById("question");
const answrBtns=document.getElementById("answerBtns");
const nextButton=document.getElementById("next-btn");

let currentQI=0;
let score=0;

function startQuiz(){
    currentQI=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();

}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQI];
    let questionNo=currentQI+1;
    qElement.innerHTML=questionNo+"."+currentQuestion.question;

    currentQuestion.answers.forEach(answer=>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answrBtns.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;

        }
        button.addEventListener("click",selectAnswer);

        
    })
    

}

function resetState(){
    nextButton.style.display="none";
    while(answrBtns.firstChild){
        answrBtns.removeChild(answrBtns.firstChild);

    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answrBtns.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled="true";
    })

    nextButton.style.display="block";
    currentQI++;

}

function showScore(){
    resetState();
    qElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="play again";
    nextButton.style.display="block";
    currentQI=0;
}

function handleNextButton(){
    if(currentQI<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQI<=questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})


startQuiz();
