import formatData from "./helper.js";

const level = localStorage.getItem("level") || "medium"

const loader = document.getElementById("Loader");
const container = document.getElementById("Container");
const questionText = document.getElementById("Question-text");
const answerList = document.querySelectorAll(".answer-text");
const scoreText = document.getElementById("Score");
const nextButton = document.getElementById("Next-btn");
const finishButton = document.getElementById("Finish-btn");
const questionNumber = document.getElementById("Question-number");
const error = document.getElementById("error");



const CORRECT_BONUS = 10;
const URL = "https://opentdb.com/api.php?amount=10&type=multiple";
let formattedData = null;
let questionIndex = 0;
let correctAnswer = null;
let score = 0;
let isAcceted = true ; 

const fetchData = async () => {
    try{
        const response = await fetch(URL);
        const json= await response.json();
        formattedData = formatData(json.results);
        start();
    } catch (err){
        loader.style.display = "none";
        error.style.display = "block"
    }
}

const start = () => {
    showQuestion();
    loader.style.display = "none";
    container.style.display = "block";
}

const showQuestion = () => {
    questionNumber.innerText = questionIndex + 1;
    const {question , answers , correctAnswersIndex} = formattedData[questionIndex];
    correctAnswer = correctAnswersIndex;
    questionText.innerText = question;
    answerList.forEach((button , index) => {
        button.innerText = answers[index];
    });
};

const checkAnswer = (event,index) => {
    if(!isAcceted) return;
    isAcceted = false;
    const isCorrect = index === correctAnswer ? true : false;
    if(isCorrect){
        event.target.classList.add("correct");
        score += CORRECT_BONUS;
        scoreText.innerText = score;
    } else {
        event.target.classList.add("incorrect");
        answerList[correctAnswer].classList.add("correct");
    }
}

const nextHandler = () => {
    questionIndex++;
    if(questionIndex < formattedData.length ){
       isAcceted = true;
        showQuestion();
        removeClass();
    } else{
        finishHandler();
    }
}
const removeClass = () => {
    answerList.forEach(button => button.className = "answer-text");
}

const finishHandler = () => {
    localStorage.setItem("score" , JSON.stringify(score));
    window.location.assign("./end.html");
}

window.addEventListener("load", fetchData);
nextButton.addEventListener("click", nextHandler);
finishButton.addEventListener("click", finishHandler);

answerList.forEach((button , index) => {
    button.addEventListener("click", (event) => checkAnswer(event, index));
})