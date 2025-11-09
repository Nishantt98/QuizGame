const questions = [
    {
        question: "If the element  A,B,C and D are added in a stack so what will be the order for the removal?",
        respostas:[
            {texto: "ABCD", correto: false},
            {texto: "BACD", correto: false},
            {texto: "CBDA", correto: false},
            {texto: "DCBA", correto: true},
        ]
    },
    {
        question: "If the element 1,2,3 and 4 are inserted in a Queue. what will be order for the removal?",
        respostas:[
            {texto: "1234", correto: true},
            {texto: "4321", correto: false},
            {texto: "3241", correto: false},
            {texto: "None of the above", correto: false},
        ]
    },
    {
        question: "Which type of data type is called build in data type?",
        respostas:[
            {texto: "Linear", correto: false},
            {texto: "Non-linear", correto: false},
            {texto: "Primitive", correto: true},
            {texto: "Non-primitive", correto: false},
        ]
    },
    {
        question: "Which of the following is not a primitive data type?",
        respostas:[
            {texto: "Float", correto: false},
            {texto: "Double", correto:false},
            {texto: "Integer", correto: false},
            {texto: "Array", correto: true},
        ]
    },
    {
        question: "What is the size of Boolean?",
        respostas:[
            {texto: "1 bit", correto: true},
            {texto: "2 bits", correto:false},
            {texto: "4 bits", correto: false},
            {texto: "8 bits", correto: false},
        ]
    },
    {
        question: "Aim of data Structure is?",
        respostas:[
            {texto: "Reduce data", correto: false},
            {texto: "Reduce expenses", correto:false},
            {texto: "Reduce Complexsity", correto: true},
            {texto: "Reduce number of code", correto:false},
        ]
    },
    {
        question: "Which language is best for data Structure?",
        respostas:[
            {texto: "Java", correto: false},
            {texto: "C/C++", correto:false},
            {texto: "Python", correto: false},
            {texto: "All of the above", correto: true},
        ]
    },
    {
        question: "The node has no Childern called?",
        respostas:[
            {texto: "Siblings", correto: false},
            {texto: "Parent node", correto:false},
            {texto: "Root node", correto: false},
            {texto: "leaf node", correto: true},
        ]
    },
    {
        question: "Close form used to represent?",
        respostas:[
            {texto: "Server", correto: false},
            {texto: "Hardware", correto:false},
            {texto: "Software", correto: false},
            {texto: "Networking", correto: true},
        ]
    },
    {
        question: "Items in linked list is called?",
        respostas:[
            {texto: "Data", correto: false},
            {texto: "Information", correto:false},
            {texto: "Element", correto: false},
            {texto: "Node", correto: true},
        ]
    },
    
    
];

const questionElement = document.getElementById("question");
const answerButtons =  document.getElementById("answer-buttons");
const nextButton =  document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState()


    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.respostas.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.texto;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correto){
            button.dataset.correto = answer.correto;
           
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correto === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correto === "true"){
            button.classList.add("correct");
            
        }
        button.disabled = true;
    });
    nextButton.style.display = "block"
}

function showScore(){
    resetState();
    questionElement.innerHTML = `Total score:${score} from ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block"
}


function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    }else{
        startQuiz();
    }
});


startQuiz();