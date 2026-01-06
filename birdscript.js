let bird = $("#bird");
let birdY = 200;
let velocity = 0;
let gravity = 0.4;
let jumpPower = -7;
let score = 0;
let isGameOver = false;

// Show Game Over Screen
function showGameOver() {
    $("#gameover").fadeIn(300);
}

// Restart button
$("#restartBtn").click(function() {
    location.reload();
});

// Create pipes
function createPipe() {
    if (isGameOver) return;

    let gap = 150;
    let topHeight = Math.random() * 250 + 50;
    let bottomHeight = window.innerHeight - topHeight - gap;

    let pipeTop = $("<div class='pipe'></div>").css({
        left: "100%",
        top: 0,
        height: topHeight
    });

    let pipeBottom = $("<div class='pipe'></div>").css({
        left: "100%",
        bottom: 0,
        height: bottomHeight
    });

    $("body").append(pipeTop, pipeBottom);

    // Move pipes
    pipeTop.animate({ left: "-120px" }, 4000, function() {
        $(this).remove();
        if (!isGameOver) {
            score++;
            $("#scorebox").text("Score: " + score);
        }
    });

    pipeBottom.animate({ left: "-120px" }, 4000, function() {
        $(this).remove();
    });

    // Collision detection
    let checkCollision = setInterval(() => {
        if (isGameOver) {
            clearInterval(checkCollision);
            return;
        }

        let b = bird[0].getBoundingClientRect();
        let t = pipeTop[0].getBoundingClientRect();
        let bt = pipeBottom[0].getBoundingClientRect();

        // Shrink bird hitbox to match visual size
        let birdBox = {
            left: b.left + 15,
            right: b.right - 15,
            top: b.top + 10,
            bottom: b.bottom - 10
        };

        let hitTop =
            birdBox.right > t.left &&
            birdBox.left < t.right &&
            birdBox.top < t.bottom;

        let hitBottom =
            birdBox.right > bt.left &&
            birdBox.left < bt.right &&
            birdBox.bottom > bt.top;

        if (hitTop || hitBottom) {
            isGameOver = true;
            showGameOver();
            clearInterval(checkCollision);
        }

        // Score counting when bird fully passes pipes
        if (!pipeTop.scored && birdBox.left > t.right) {
            score++;
            $("#scorebox").text("Score: " + score);
            pipeTop.scored = true;
        }

    }, 20);

}

// Gravity + movement
setInterval(() => {
    if (isGameOver) return;

    velocity += gravity;
    birdY += velocity;

    if (birdY < 0) birdY = 0;

    bird.css("top", birdY + "px");

    // Bird hits ground
    if (birdY > window.innerHeight - 70) {
        isGameOver = true;
        showGameOver();
    }
}, 20);

// Jump
$(document).keydown(e => {
    if (e.key === " ") {
        velocity = jumpPower;
    }
});

// Pipe generator
setInterval(createPipe, 2000);