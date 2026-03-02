let level = 1;
let xp = 0;
let lives = 3;

const questions = [
    {q:"Which tag creates heading in HTML?", a:"h1"},
    {q:"Which tag creates a form?", a:"form"},
    {q:"Which property changes text color in CSS?", a:"color"},
    {q:"Which display value enables flexbox?", a:"flex"},
    {q:"Build a simple card layout using div (type: div)", a:"div"}
];

const raja = document.getElementById("raja");
const questionEl = document.getElementById("question");
const message = document.getElementById("message");

function loadQuestion(){
    questionEl.innerText = questions[level-1].q;
}

loadQuestion();

function submitAnswer(){
    const userAnswer = document.getElementById("answer").value.toLowerCase();

    if(userAnswer === questions[level-1].a){

        xp += 10;
        document.getElementById("xp").innerText = xp;

        message.innerText = "Correct! Rakshas defeated!";
        message.style.color = "lightgreen";

        moveRaja();

        level++;

        if(level > 5){
            winGame();
        }else{
            document.getElementById("level").innerText = level;
            lives = 3;
            document.getElementById("lives").innerText = lives;
            loadQuestion();
        }

    }else{
        lives--;
        document.getElementById("lives").innerText = lives;
        message.innerText = "Wrong! You lost a life.";
        message.style.color = "red";

        if(lives === 0){
            alert("Level Failed! Retry.");
            lives = 3;
            document.getElementById("lives").innerText = lives;
        }
    }

    document.getElementById("answer").value="";
}

function moveRaja(){
    raja.style.left = (level * 120 + 20) + "px";
    document.getElementById("enemy").style.display = "none";
    setTimeout(()=>{
        document.getElementById("enemy").style.display = "block";
    },500);
}

function winGame(){
    document.querySelector(".question-box").classList.add("hidden");
    document.getElementById("enemy").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");
}