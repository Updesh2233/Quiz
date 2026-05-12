const questions = [
    {
        question: "What is the capital of India?",
        answers:[
            {text: "Delhi", correct: true},
            {text: "Mumbai", correct: false},
            {text: "Kolkata", correct: false},
            {text: "Chennai", correct: false}
        ]
    },
     {
        question: "In which city do you live?",
        answers:[
            {text: "Delhi", correct: true},
            {text: "Mumbai", correct: false},
            {text: "Kolkata", correct: false},
            {text: "Chennai", correct: false}
        ]
    },
     {
        question: "Who is the prime minister of india?",
        answers:[
            {text: "Vijay Thalapati", correct: false},
            {text: "Mota bhai", correct: false},
            {text: "Narendra Modi", correct: true},
            {text: "Rahul Gandhi", correct: false}
        ]
    },
     {
        question: "what is the value of pi?",
        answers:[
            {text: "3.14159", correct: true},
            {text: "2.71828", correct: false},
            {text: "1.41421", correct: false},
            {text: "1.73205", correct: false}
        ]
    },
     {
        question: "National bird of india is?",
        answers:[
            {text: "Sparrow", correct: false},
            {text: "Elephant", correct: false},
            {text: "Hen", correct: false},
            {text: "Peacock", correct: true}
        ]
    },
]

const questionElement = document.getElementById("question");
const buttonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){

    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex +1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        buttonsElement.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(buttonsElement.firstChild){
        buttonsElement.removeChild(buttonsElement.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(buttonsElement.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();

