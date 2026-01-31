document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.getElementById("start-btn");
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    const questionContainer = document.getElementById("question-container");
    const questionText = document.getElementById("question-text");
    const choicesList = document.getElementById("choices-list");
    const resultContainer = document.getElementById("result-container");
    const scoreDisplay = document.getElementById("score");
    const questionMarksDisplay = document.getElementById("question-marks");

    const questions =[
        {question: "What is the capital of France?",
         choices: ["Paris", "London", "Berlin", "Madrid"],
         answer: "Paris",
         marks: 1
            
        },
        {
            question: "What is 2 + 2?",
            choices: ["3", "4", "5", "6"],
            answer: "4",
            marks: 1
        },
        {
            question: "What is the largest planet in our solar system?",
            choices: ["Earth", "Mars", "Jupiter", "Saturn"],
            answer: "Jupiter",
            marks: 3
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedChoice = null;
    

    startBtn.addEventListener("click", startQuiz );
    nextBtn.addEventListener("click", () => {
        if(selectedChoice === null)return;
        const correctAnswer = questions[currentQuestionIndex].answer;

        if(selectedChoice === correctAnswer){
            score+= questions[currentQuestionIndex].marks;
        }
        currentQuestionIndex++;
        selectedChoice = null;
        if(currentQuestionIndex< questions.length){
        
        showQuestion();
        }else{
            showResult();
        }

    });
    restartBtn.addEventListener("click", () => {
        currentQuestionIndex = 0;
        score = 0;
        resultContainer.classList.add("hidden");
        startQuiz();
    });

    function startQuiz(){
        startBtn.classList.add("hidden");
        resultContainer.classList.add("hidden");
        questionContainer.classList.remove("hidden");
       
        showQuestion();


    }

    function showQuestion(){
        nextBtn.classList.add("hidden");
        questionText.textContent = questions[currentQuestionIndex].question;
        questionMarksDisplay.textContent = `(Marks: ${questions[currentQuestionIndex].marks})`;
        choicesList.innerHTML="";//clear previous choices
        //reset selectedChoice
        selectedChoice= null;
        questions[currentQuestionIndex].choices.forEach(choice => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.className = "choice-text";
        span.textContent = choice;

        li.appendChild(span);
        li.addEventListener("click", () => selectChoice(li,choice));
        choicesList.appendChild(li);
    });

    
}

    function selectChoice(li,choice){
        const items = choicesList.querySelectorAll("li");
        items.forEach((item) => item.classList.remove("selected"));

        li.classList.add("selected");

        selectedChoice = choice;
        nextBtn.classList.remove("hidden");
    }

    function showResult(){
        questionContainer.classList.add("hidden");
        resultContainer.classList.remove("hidden");
        const totalMarks = questions.reduce((sum,que) => sum+que.marks, 0);
        scoreDisplay.textContent = `${score} out of ${totalMarks}`;
    }

});
   