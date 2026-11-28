const score = JSON.parse(localStorage.getItem("score"));
const scoreEle = document.querySelector("p");
const input = document.querySelector("input");
const button = document.querySelector("button");
const highScore = JSON.parse(localStorage.getItem("highScore")) || [];

scoreEle.innerText = score;

const saveHandler = () => {
    if(!input.value || !score){
        alert("Please enter your name and make sure you have a score to save");
    } else{
        const finalScore = { name : input.value , score : score};
        highScore.push(finalScore);
        highScore.sort((a,b) => b.score - a.score);
        highScore.splice(10); 
        localStorage.setItem("highScore" , JSON.stringify(highScore));
        localStorage.removeItem("score");
        window.location.assign("./index.html");
        console.log(finalScore);
    }
}

button.addEventListener("click" , saveHandler)