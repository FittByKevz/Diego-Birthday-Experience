
/* ==========================================
   DIEGO'S BIRTHDAY EXPERIENCE
   Interactive functions and mini games
   Created by Kevin
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. GENERAL ELEMENTS
    // ======================================

    const $ = (id) => document.getElementById(id);

    const completed = {
        puzzle: false,
        snake: false
    };


    // ======================================
    // 2. MAGICAL BACKGROUND
    // ======================================

    // Add the starry background if it isn't
    // already included in the HTML.

    if (!document.querySelector(".sky")) {
        const sky = document.createElement("div");
        sky.className = "sky";
        sky.setAttribute("aria-hidden", "true");

        const stars = document.createElement("div");
        stars.className = "stars";

        const moon = document.createElement("div");
        moon.className = "moon";

        sky.append(stars, moon);
        document.body.prepend(sky);
    }


    // ======================================
    // 3. NAVIGATION
    // ======================================

    $("beginBtn")?.addEventListener("click", () => {
        $("letter").scrollIntoView({
            behavior: "smooth"
        });
    });


    // ======================================
    // 4. MUSIC BUTTON
    // ======================================

    const musicButton = $("musicToggle");

    musicButton?.addEventListener("click", () => {

        window.open(
            "https://youtu.be/oWtQvF0WRYM",
            "_blank"
        );

        musicButton.innerHTML =
            '♫ <span>Our song is waiting!</span>';

        musicButton.setAttribute(
            "aria-pressed",
            "true"
        );

    });


    // ======================================
    // 5. GAME NAVIGATION
    // ======================================

    $("openPuzzle")?.addEventListener("click", () => {

        $("puzzlePanel").classList.remove("hidden");
        $("snakePanel").classList.add("hidden");

        $("puzzlePanel").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    $("openSnake")?.addEventListener("click", () => {

        $("snakePanel").classList.remove("hidden");
        $("puzzlePanel").classList.add("hidden");

        drawSnake();

        $("snakePanel").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    document.querySelectorAll("[data-close]")
        .forEach(button => {

            button.addEventListener("click", () => {

                $(button.dataset.close)
                    .classList.add("hidden");

            });

        });


    // ======================================
    // 6. SECRET GIFT UNLOCK SYSTEM
    // ======================================

    function updateUnlock() {

        const unlocked =
            completed.puzzle && completed.snake;

        $("unlockBtn").disabled = !unlocked;

        $("lockIcon").textContent =
            unlocked ? "✨" : "🔒";

        $("lockTitle").textContent =
            unlocked
                ? "Your gift is ready!"
                : "A surprise is waiting";

        $("lockText").textContent =
            unlocked
                ? "You unlocked your birthday surprise."
                : "Complete the puzzle and play one round of Snake.";

    }


    $("unlockBtn")?.addEventListener("click", () => {

        if (!completed.puzzle || !completed.snake) {
            return;
        }

        $("finalMessage").classList.remove("hidden");

        $("finalMessage").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        celebrate();

    });


    // ======================================
    // 7. CELEBRATION EFFECT
    // ======================================

    function celebrate() {

        const colors = [
            "#D8BD7D",
            "#F4EDDA",
            "#8299B5",
            "#E5CD91"
        ];

        for (let i = 0; i < 45; i++) {

            const particle = document.createElement("div");

            particle.style.position = "fixed";
            particle.style.left = Math.random() * 100 + "vw";
            particle.style.top = "-15px";
            particle.style.width = "7px";
            particle.style.height = "11px";
            particle.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            particle.style.borderRadius = "2px";
            particle.style.zIndex = "9999";
            particle.style.pointerEvents = "none";

            document.body.appendChild(particle);

            const distance = window.innerHeight + 40;

            const animation = particle.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform:
                            `translateY(${distance}px) rotate(${Math.random() * 900}deg)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 1800 + Math.random() * 1800,
                    easing: "ease-in"
                }
            );

            animation.onfinish = () => particle.remove();

        }

    }


    // ======================================
    // 8. MAGIC PUZZLE
    // ======================================

    let tiles = [];
    let moves = 0;

    const puzzleBoard = $("puzzleBoard");

    function isSolved() {

        return tiles.every((value, index) => {

            return value === (index === 8 ? 0 : index + 1);

        });

    }


    function getAdjacentPositions(position) {

        const row = Math.floor(position / 3);
        const col = position % 3;

        const positions = [];

        if (row > 0) positions.push(position - 3);
        if (row < 2) positions.push(position + 3);
        if (col > 0) positions.push(position - 1);
        if (col < 2) positions.push(position + 1);

        return positions;

    }


    function shufflePuzzle() {

        // Start from a solved board.
        // Random legal moves guarantee solvability.

        tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0];

        let emptyPosition = 8;
        let previousPosition = -1;

        for (let i = 0; i < 100; i++) {

            let options =
                getAdjacentPositions(emptyPosition);

            options = options.filter(
                position => position !== previousPosition
            );

            const chosen =
                options[Math.floor(Math.random() * options.length)];

            [
                tiles[emptyPosition],
                tiles[chosen]
            ] = [
                tiles[chosen],
                tiles[emptyPosition]
            ];

            previousPosition = emptyPosition;
            emptyPosition = chosen;

        }

        moves = 0;

        $("puzzleReward").classList.add("hidden");

        renderPuzzle();

    }


    function renderPuzzle() {

        puzzleBoard.innerHTML = "";

        tiles.forEach((value, index) => {

            const button = document.createElement("button");

            button.className = "tile";

            if (value === 0) {

                button.classList.add("empty");
                button.disabled = true;

            } else {

                button.textContent = value === 8 ? "✦" : value;

            }

            button.setAttribute(
                "aria-label",
                value === 0 ? "Empty space" : `Tile ${value}`
            );

            button.addEventListener("click", () => {
                moveTile(index);
            });

            puzzleBoard.appendChild(button);

        });

        $("puzzleStatus").textContent =
            `Moves: ${moves}`;

    }


    function moveTile(position) {

        const emptyPosition = tiles.indexOf(0);

        const possibleMoves =
            getAdjacentPositions(emptyPosition);

        if (!possibleMoves.includes(position)) {
            return;
        }

        [
            tiles[position],
            tiles[emptyPosition]
        ] = [
            tiles[emptyPosition],
            tiles[position]
        ];

        moves++;

        renderPuzzle();

        if (isSolved()) {

            completed.puzzle = true;

            $("puzzleReward").classList.remove("hidden");

            updateUnlock();

            celebrate();

        }

    }


    $("shufflePuzzle")?.addEventListener(
        "click",
        shufflePuzzle
    );


    // ======================================
    // 9. SNAKE ADVENTURE
    // ======================================

    const canvas = $("snakeCanvas");
    const ctx = canvas.getContext("2d");

    const cell = 18;
    const gridSize = 20;

    let snake = [];
    let food = {};

    let direction = { x: 1, y: 0 };
    let nextDirection = { x: 1, y: 0 };

    let score = 0;
    let snakeTimer = null;
    let snakeEnded = true;


    // Create a new star in a free position.

    function placeFood() {

        do {

            food = {
                x: Math.floor(Math.random() * gridSize),
                y: Math.floor(Math.random() * gridSize)
            };

        } while (
            snake.some(part =>
                part.x === food.x &&
                part.y === food.y
            )
        );

    }


    // Draw the game.

    function drawSnake() {

        ctx.fillStyle = "#061323";
        ctx.fillRect(0, 0, 360, 360);

        // Grid.

        ctx.strokeStyle = "#ffffff0b";

        for (let i = 0; i <= gridSize; i++) {

            ctx.beginPath();
            ctx.moveTo(i * cell, 0);
            ctx.lineTo(i * cell, 360);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i * cell);
            ctx.lineTo(360, i * cell);
            ctx.stroke();

        }

        // Star.

        ctx.fillStyle = "#e2c77f";
        ctx.font = "18px sans-serif";

        ctx.fillText(
            "✦",
            food.x * cell + 2,
            food.y * cell + 16
        );

        // Snake.

        snake.forEach((part, index) => {

            ctx.fillStyle =
                index === 0 ? "#f0d58e" : "#8ca8c5";

            ctx.fillRect(
                part.x * cell + 2,
                part.y * cell + 2,
                cell - 4,
                cell - 4
            );

        });

    }


    // Reset the game.

    function resetSnake() {

        snake = [
            { x: 9, y: 10 },
            { x: 8, y: 10 },
            { x: 7, y: 10 }
        ];

        direction = { x: 1, y: 0 };
        nextDirection = { x: 1, y: 0 };

        score = 0;
        snakeEnded = true;

        placeFood();

        $("snakeStatus").textContent = "Score: 0";

        $("snakeReward").classList.add("hidden");

        drawSnake();

    }


    // End the game.
    // Both winning and losing give the birthday message.

    function endSnake(won = false) {

        clearInterval(snakeTimer);

        snakeTimer = null;
        snakeEnded = true;

        completed.snake = true;

        $("snakeReward").textContent = won

            ? "You collected 10 stars! You're amazing! May God bless your new year with happiness, strength, and peace. Happy Birthday, Diego! ✨"

            : "Game over? No worries. You still win today! May God bless your new year with happiness, strength, and peace. Happy Birthday, Diego! 💙";

        $("snakeReward").classList.remove("hidden");

        $("snakeStatus").textContent =
            `Final score: ${score}`;

        updateUnlock();

    }


    // One movement step.

    function stepSnake() {

        direction = nextDirection;

        const head = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y
        };

        const eating =
            head.x === food.x &&
            head.y === food.y;

        // Collision with walls.

        if (
            head.x < 0 ||
            head.y < 0 ||
            head.x >= gridSize ||
            head.y >= gridSize
        ) {

            endSnake();
            return;

        }

        // Collision with the snake itself.

        const bodyToCheck = eating
            ? snake
            : snake.slice(0, -1);

        const collision = bodyToCheck.some(part =>
            part.x === head.x &&
            part.y === head.y
        );

        if (collision) {

            endSnake();
            return;

        }

        snake.unshift(head);

        if (eating) {

            score++;

            if (score >= 10) {

                $("snakeStatus").textContent =
                    `Score: ${score}`;

                drawSnake();
                endSnake(true);

                return;

            }

            placeFood();

        } else {

            snake.pop();

        }

        $("snakeStatus").textContent =
            `Score: ${score}`;

        drawSnake();

    }


    // Start a new round.

    function startSnake() {

        clearInterval(snakeTimer);

        resetSnake();

        snakeEnded = false;

        snakeTimer = setInterval(stepSnake, 145);

    }


    // Direction controls.

    function changeDirection(name) {

        if (snakeEnded) return;

        const directions = {

            up: { x: 0, y: -1 },
            down: { x: 0, y: 1 },
            left: { x: -1, y: 0 },
            right: { x: 1, y: 0 }

        };

        const chosen = directions[name];

        if (!chosen) return;

        // Prevent reversing directly.

        if (
            chosen.x === -direction.x &&
            chosen.y === -direction.y
        ) {
            return;
        }

        nextDirection = chosen;

    }


    $("startSnake")?.addEventListener(
        "click",
        startSnake
    );


    document.querySelectorAll("[data-dir]")
        .forEach(button => {

            button.addEventListener("click", () => {

                changeDirection(button.dataset.dir);

            });

        });


    // Keyboard controls for computers.

    document.addEventListener("keydown", event => {

        const keys = {

            ArrowUp: "up",
            ArrowDown: "down",
            ArrowLeft: "left",
            ArrowRight: "right"

        };

        const chosen = keys[event.key];

        if (chosen && !snakeEnded) {

            event.preventDefault();

            changeDirection(chosen);

        }

    });


    // ======================================
    // 10. INITIALIZE EVERYTHING
    // ======================================

    shufflePuzzle();

    resetSnake();

    updateUnlock();

});
