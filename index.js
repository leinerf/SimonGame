var pattern;
var index;
var level;
var gameStarted = false;

$(document).on("keydown", function(event) {
    if (gameStarted) {
        return;
    }
    pattern = [];
    index = 0;
    level = 0;
    gameStarted = true;
    addColor();
    updateLevel();
})

$(".btn").on("click", function(e) {
    if (!gameStarted) {
        return;
    }
    var color = $(e.target).attr("id");
    if (color != pattern[index]) {
        gameOver();
        return;
    }
    index++;
    if (index === pattern.length) {
        index = 0;
        addColor();
        updateLevel();
    } else {
        animateColor(color);
        playSound(color);
    }
})


function addColor() {
    var colors = ["red", "blue", "yellow", "green"];
    var i = Math.floor(Math.random() * 4);
    var color = colors[i];
    pattern.push(color);
    animateColor(color);
    playSound(color);
}

function animateColor(color) {
    $("#" + color).addClass("pressed");
    setTimeout(function() {
        $("#" + color).removeClass("pressed")
    }, 500);
}

function updateLevel() {
    level++;
    var text = "Level " + level;
    $("#level-title").text(text);
}

function gameOver() {
    gameStarted = false;
    $("#level-title").text("Game Over, Press Any Key to Restart");
    $("body").addClass("game-over");
    setTimeout(function() {
        $("body").removeClass("game-over");
    }, 250);
    playSound("wrong");
}

function playSound(fileName) {
    var audio = new Audio("./sounds/" + fileName + ".mp3");
    audio.play();
}