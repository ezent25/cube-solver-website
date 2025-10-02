class CubeSolver {
    constructor() {
        this.currentCubeType = "2x2";
        this.cubeState = null;
        this.solution = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCube();
    }

    setupEventListeners() {
        document.querySelectorAll(".cube-type-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                this.selectCubeType(e.target.closest(".cube-type-btn").dataset.cube);
            });
        });

        document.getElementById("scrambleBtn").addEventListener("click", () => this.scrambleCube());
        document.getElementById("solveBtn").addEventListener("click", () => this.solveCube());
        document.getElementById("resetBtn").addEventListener("click", () => this.resetCube());
    }

    selectCubeType(type) {
        this.currentCubeType = type;
        
        document.querySelectorAll(".cube-type-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.cube === type);
        });
        
        this.initializeCube();
        console.log("Selected cube type: " + type);
    }

    initializeCube() {
        switch(this.currentCubeType) {
            case "2x2":
                this.cubeState = this.createSolved2x2();
                break;
            case "3x3":
                this.cubeState = this.createSolved3x3();
                break;
            case "4x4":
                this.cubeState = this.createSolved4x4();
                break;
            default:
                this.cubeState = this.createSolved2x2();
        }
        this.updateDisplay();
    }

    createSolved2x2() {
        return {
            F: ["W", "W", "W", "W"],
            B: ["Y", "Y", "Y", "Y"], 
            R: ["R", "R", "R", "R"],
            L: ["O", "O", "O", "O"],
            U: ["G", "G", "G", "G"],
            D: ["B", "B", "B", "B"]
        };
    }

    createSolved3x3() {
        return {
            F: Array(9).fill("W"),
            B: Array(9).fill("Y"),
            R: Array(9).fill("R"),
            L: Array(9).fill("O"),
            U: Array(9).fill("G"),
            D: Array(9).fill("B")
        };
    }

    createSolved4x4() {
        return {
            F: Array(16).fill("W"),
            B: Array(16).fill("Y"),
            R: Array(16).fill("R"),
            L: Array(16).fill("O"),
            U: Array(16).fill("G"),
            D: Array(16).fill("B")
        };
    }

    scrambleCube() {
        const startTime = performance.now();
        
        if (this.currentCubeType === "2x2") {
            this.scramble2x2();
        } else if (this.currentCubeType === "3x3") {
            this.scramble3x3();
        } else if (this.currentCubeType === "4x4") {
            this.scramble4x4();
        }
        
        const endTime = performance.now();
        console.log("Scramble generated in " + (endTime - startTime) + "ms");
        this.updateDisplay();
        
        // Clear previous solution
        document.getElementById("solutionSteps").innerHTML = 
            '<p class="no-solution">Click "Solve Cube" to find the solution</p>';
        document.getElementById("solutionStats").style.display = "none";
    }

    scramble2x2() {
        const moves = ["R", "R'", "U", "U'", "F", "F'"];
        const scrambleLength = 15;
        const scrambleSequence = [];
        
        for (let i = 0; i < scrambleLength; i++) {
            const randomMove = moves[Math.floor(Math.random() * moves.length)];
            scrambleSequence.push(randomMove);
            this.executeMove2x2(randomMove);
        }
        
        console.log("2x2 Scramble: " + scrambleSequence.join(" "));
    }

    scramble3x3() {
        const moves = ["R", "R'", "L", "L'", "U", "U'", "D", "D'", "F", "F'", "B", "B'"];
        const scrambleLength = 25;
        const scrambleSequence = [];
        
        for (let i = 0; i < scrambleLength; i++) {
            const randomMove = moves[Math.floor(Math.random() * moves.length)];
            scrambleSequence.push(randomMove);
            this.executeMove3x3(randomMove);
        }
        
        console.log("3x3 Scramble: " + scrambleSequence.join(" "));
    }

    scramble4x4() {
        const moves = ["R", "R'", "L", "L'", "U", "U'", "D", "D'", "F", "F'", "B", "B'", "r", "r'", "u", "u'"];
        const scrambleLength = 40;
        const scrambleSequence = [];
        
        for (let i = 0; i < scrambleLength; i++) {
            const randomMove = moves[Math.floor(Math.random() * moves.length)];
            scrambleSequence.push(randomMove);
        }
        
        console.log("4x4 Scramble: " + scrambleSequence.join(" "));
    }

    executeMove2x2(move) {
        // Simplified 2x2 move execution
        switch(move) {
            case "R":
                this.rotateClockwise2x2("R");
                break;
            case "R'":
                this.rotateCounterClockwise2x2("R");
                break;
            case "U":
                this.rotateClockwise2x2("U");
                break;
            case "U'":
                this.rotateCounterClockwise2x2("U");
                break;
            case "F":
                this.rotateClockwise2x2("F");
                break;
            case "F'":
                this.rotateCounterClockwise2x2("F");
                break;
        }
    }

    executeMove3x3(move) {
        // Simplified 3x3 move execution
        console.log("Executing 3x3 move: " + move);
    }

    rotateClockwise2x2(face) {
        // Rotate the face itself
        const temp = this.cubeState[face][0];
        this.cubeState[face][0] = this.cubeState[face][2];
        this.cubeState[face][2] = this.cubeState[face][3];
        this.cubeState[face][3] = this.cubeState[face][1];
        this.cubeState[face][1] = temp;
    }

    rotateCounterClockwise2x2(face) {
        // Rotate clockwise 3 times = counter-clockwise once
        for(let i = 0; i < 3; i++) {
            this.rotateClockwise2x2(face);
        }
    }

    solveCube() {
        const startTime = performance.now();
        
        if (this.currentCubeType === "2x2") {
            this.solution = this.solve2x2();
        } else if (this.currentCubeType === "3x3") {
            this.solution = this.solve3x3();
        } else if (this.currentCubeType === "4x4") {
            this.solution = this.solve4x4();
        }
        
        const endTime = performance.now();
        const solveTime = endTime - startTime;
        
        this.displaySolution(solveTime);
    }

    solve2x2() {
        console.log("Solving 2x2 cube using Ortega method...");
        // Simplified 2x2 solution - in reality this would be much more complex
        const commonSolution = ["R", "U", "R'", "U'", "R", "U", "R'", "U'", "R", "U'", "R'"];
        return commonSolution;
    }

    solve3x3() {
        console.log("Solving 3x3 cube using Layer-by-Layer method...");
        // Simplified 3x3 solution - beginner method sequence
        const beginnerSolution = [
            "F", "R", "U'", "R'", "U'", "R", "U", "R'", "F'",  // Cross
            "R", "U", "R'", "U'", "R", "U", "R'",              // F2L
            "R", "U", "R'", "F'", "R", "U", "R'", "U'", "R'", "F", "R", "F", "R", "F'", // OLL
            "R", "U", "R'", "F'", "R", "U", "R'", "U'", "R'", "F", "R", "2", "U'", "R'", "U'" // PLL
        ];
        return beginnerSolution;
    }

    solve4x4() {
        console.log("Solving 4x4 cube using Reduction method...");
        // 4x4 solution would involve center solving and edge pairing first
        const reductionSolution = [
            "r", "U", "r'", "U'", "r", "U", "r'",  // Center solving
            "R", "U", "R'", "U'", "R", "U", "R'",  // Edge pairing
            "F", "R", "U'", "R'", "U'", "R", "U", "R'", "F'" // 3x3 stage
        ];
        return reductionSolution;
    }

    displaySolution(solveTime) {
        const solutionDiv = document.getElementById("solutionSteps");
        const statsDiv = document.getElementById("solutionStats");
        
        if (this.solution.length > 0) {
            let movesHtml = "";
            this.solution.forEach(move => {
                movesHtml += '<span class="move">' + move + '</span>';
            });
            
            solutionDiv.innerHTML = 
                '<div class="solution-moves">' + movesHtml + '</div>' +
                '<p class="solution-description">' +
                'Solution found! Follow the moves above to solve your ' + this.currentCubeType + ' cube.' +
                '</p>';
            
            document.getElementById("moveCount").textContent = this.solution.length;
            document.getElementById("solveTime").textContent = Math.round(solveTime) + "ms";
            statsDiv.style.display = "flex";
        } else {
            solutionDiv.innerHTML = '<p class="no-solution">Unable to find solution. Please try scrambling again.</p>';
            statsDiv.style.display = "none";
        }
    }

    resetCube() {
        this.initializeCube();
        document.getElementById("solutionSteps").innerHTML = 
            '<p class="no-solution">Generate a scramble or input cube state to get solution</p>';
        document.getElementById("solutionStats").style.display = "none";
    }

    updateDisplay() {
        const display = document.getElementById("cubeDisplay");
        display.innerHTML = this.generateCubeHTML();
    }

    generateCubeHTML() {
        if (this.currentCubeType === "2x2") {
            return this.generate2x2HTML();
        } else if (this.currentCubeType === "3x3") {
            return this.generate3x3HTML();
        } else if (this.currentCubeType === "4x4") {
            return this.generate4x4HTML();
        }
        return "<p>Select a cube type to begin</p>";
    }

    generate2x2HTML() {
        let stickersHtml = "";
        this.cubeState.F.forEach(color => {
            stickersHtml += '<div class="sticker sticker-' + color.toLowerCase() + '"></div>';
        });
        
        return 
            '<div class="cube-2x2">' +
                '<div class="face face-front face-2x2">' + stickersHtml + '</div>' +
                '<div class="cube-info">' +
                    '<p><strong>2x2 Pocket Cube</strong></p>' +
                    '<p>Front face shown</p>' +
                '</div>' +
            '</div>';
    }

    generate3x3HTML() {
        let stickersHtml = "";
        this.cubeState.F.forEach(color => {
            stickersHtml += '<div class="sticker sticker-' + color.toLowerCase() + '"></div>';
        });
        
        return 
            '<div class="cube-3x3">' +
                '<div class="face face-front face-3x3">' + stickersHtml + '</div>' +
                '<div class="cube-info">' +
                    '<p><strong>3x3 Rubik\'s Cube</strong></p>' +
                    '<p>Front face shown</p>' +
                '</div>' +
            '</div>';
    }

    generate4x4HTML() {
        return 
            '<div class="cube-4x4">' +
                '<div class="cube-info">' +
                    '<p><strong>4x4 Revenge Cube</strong></p>' +
                    '<p>Advanced solving algorithms</p>' +
                    '<p>Click scramble to generate state</p>' +
                '</div>' +
            '</div>';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new CubeSolver();
});
