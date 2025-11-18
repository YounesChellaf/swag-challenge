document.addEventListener('DOMContentLoaded', () => {
    const fortBackground = document.getElementById('fort-background');
    const guardLeft = document.getElementById('guard-left');
    const guardRight = document.getElementById('guard-right');
    const bubbleLeft = document.getElementById('bubble-left');
    const bubbleRight = document.getElementById('bubble-right');
    
    const gameMessages = document.getElementById('game-messages');
    const messageText = document.getElementById('message-text');
    const startButton = document.getElementById('start-button');
    const winScreen = document.getElementById('win-screen');
    const restartButton = document.getElementById('restart-button');

    // User info
    const winMessage = document.getElementById('win-message');
    const coinFormArea = document.getElementById('coin-form-area');
    const emailInput = document.getElementById('email-input');
    const companyInput = document.getElementById('company-input');
    const getCoinButton = document.getElementById('coin-button');

    let currentGuard = 0;
    let guardsReady = [false, false];
    const shafts = [];

    const questions = [
        {
            guard: 'left',
            question: "What is the primary function of a firewall in network security?",
            choices: ["Monitor and filter network traffic", "Encrypt data packets", "Route data between networks"],
            correct: "Monitor and filter network traffic"
        },
        {
            guard: 'right',
            question: "Which term best describes using deceptive emails to trick users?",
            choices: ["DDoS", "Phishing", "SQL Injection"],
            correct: "Phishing"
        }
    ];

    // --- Game Initialization & Start ---
    function initializeGame() {
        // Reset game state
        currentGuard = 0;
        guardsReady = [false, false];
        winScreen.style.display = 'none';
        messageText.textContent = "Pass the Guards. Earn the Vault.";
        
        // Reset guard positions and shafts
        guardLeft.style.transform = 'translateX(0)';
        guardRight.style.transform = 'translateX(0)';
        guardLeft.style.left = '-450px'; 
        guardRight.style.right = '-250px';
        
        bubbleLeft.classList.remove('active');
        bubbleRight.classList.remove('active');
        bubbleLeft.innerHTML = '';
        bubbleRight.innerHTML = '';
        removeShafts();
    }

    startButton.addEventListener('click', startGame);

    function startGame() {
        gameMessages.style.display = 'none';
        
        guardLeft.style.left = '-5%';
        guardRight.style.right = '25%';
        
        guardLeft.classList.add('active');
        guardRight.classList.add('active');
        
        const slideTime = 2000; 

        setTimeout(addShafts, slideTime + 200);
        setTimeout(askQuestion, slideTime + 1200); 
    }

    // --- Shaft Management (No changes here unless you adjust guard size again) ---
    function addShafts() {
        removeShafts();

        const guardWidth = 500;
        const shaftLength = 600; 
        const shaftImageWidth = 600; 
        const guardOffset = 0;
        const horizontalOffset = 15;

        // --- Shaft 1 (Left Guard) ---
        const shaft1Div = document.createElement('div'); 
        shaft1Div.classList.add('shaft');
        shaft1Div.id = 'shaft-1';
        shaft1Div.style.width = `${shaftImageWidth}px`;
        shaft1Div.style.height = `${shaftLength}px`;
        shaft1Div.style.transformOrigin = 'bottom center';
        shaft1Div.style.position = 'absolute';
        
        const shaft1Img = document.createElement('img');
        shaft1Img.src = './assets/shaft.png';
        shaft1Img.alt = 'Guard Shaft';
        shaft1Div.appendChild(shaft1Img);

        // Rotation and positioning
        shaft1Div.style.transform = 'rotate(45deg)';
        shaft1Div.style.left = `calc(80px)`;
        shaft1Div.style.bottom = `-50px`;
        shaft1Div.style.zIndex = 4;
        guardLeft.appendChild(shaft1Div);

        // --- Shaft 2 (Right Guard) ---
        const shaft2Div = document.createElement('div'); 
        shaft2Div.classList.add('shaft');
        shaft2Div.id = 'shaft-2';
        shaft2Div.style.width = `${shaftImageWidth}px`; 
        shaft2Div.style.height = `${shaftLength}px`; 
        shaft2Div.style.transformOrigin = 'bottom center';
        shaft2Div.style.position = 'absolute';

        const shaft2Img = document.createElement('img'); 
        shaft2Img.src = './assets/shaft.png'; 
        shaft2Img.alt = 'Guard Shaft';
        shaft2Div.appendChild(shaft2Img);

        // Rotation and positioning
        shaft2Div.style.transform = 'rotate(-45deg)';
        shaft2Div.style.left = `calc(-160px)`;
        shaft2Div.style.bottom = `-50px`;
        shaft2Div.style.zIndex = 4;
        guardRight.appendChild(shaft2Div);
        
        shafts.push(shaft1Div, shaft2Div);
    }

    function rotateShaft(guardIndex, vertical = true) {
        const shaftToRotate = shafts[guardIndex];
        if (shaftToRotate) {
            shaftToRotate.style.transition = 'transform 0.5s ease-out';
            const crossedAngle = guardIndex === 0 ? 'rotate(45deg)' : 'rotate(-45deg)';
            shaftToRotate.style.transform = vertical ? 'rotate(0deg)' : crossedAngle;
        }
    }

    function removeShafts() {
        shafts.forEach(shaft => shaft.remove());
        shafts.length = 0;
    }


    function askQuestion() {
        if (currentGuard < questions.length) {
            const q = questions[currentGuard];
            
            // Determine which bubble and guard to use
            const activeBubble = q.guard === 'left' ? bubbleLeft : bubbleRight;
            const otherBubble = q.guard === 'left' ? bubbleRight : bubbleLeft;
            
            // Clear bubbles and activate the current one
            bubbleLeft.innerHTML = '';
            bubbleRight.innerHTML = '';
            otherBubble.classList.remove('active');
            activeBubble.classList.add('active');

            // 1. Create the Question Text element
            const questionP = document.createElement('p');
            questionP.classList.add('bubble-question');
            questionP.textContent = q.question;
            activeBubble.appendChild(questionP);

            // 2. Create the Choices Container
            const choicesDiv = document.createElement('div');
            choicesDiv.classList.add('bubble-choices');
            activeBubble.appendChild(choicesDiv);

            // 3. Create the Choice Buttons
            q.choices.forEach(choice => {
                const button = document.createElement('button');
                button.textContent = choice;
                button.addEventListener('click', () => checkAnswer(choice, q.correct, activeBubble));
                choicesDiv.appendChild(button);
            });
            
        } else {
            if (guardsReady[0] && guardsReady[1]) {
                winGame();
            }
        }
    }

    function checkAnswer(selectedChoice, correctAnswer, currentBubble) {
        currentBubble.querySelectorAll('button').forEach(btn => btn.disabled = true);
        
        if (selectedChoice === correctAnswer) {
            currentBubble.innerHTML = '<p class="bubble-question" style="color:#4CAF50;">Correct! Proceed to the next trial.</p>'; 
            
            guardsReady[currentGuard] = true;
            rotateShaft(currentGuard, true);
            
            currentGuard++;
            setTimeout(() => {
                currentBubble.classList.remove('active');
                askQuestion(); 
            }, 1500); 
        } else {
            currentBubble.innerHTML = '<p class="bubble-question" style="color:#f44336;">Incorrect! Try again.</p>';
            rotateShaft(currentGuard, false); 
            
            setTimeout(() => {
                askQuestion();
            }, 1500); 
        }
    }

    function winGame() {
        // Hide guards/shafts
        guardLeft.style.display = 'none';
        guardRight.style.display = 'none';
        removeShafts();
        
        // Show the win screen with the initial certificate signing prompt
        winScreen.style.display = 'block';
        winMessage.textContent = "Trial Passed! Certification Awaits.";
        coinFormArea.style.display = 'block';
        coinFormArea.style.marginLeft = '100px';
        
        // Ensure form elements are visible and inputs are clear
        emailInput.style.display = 'block';
        companyInput.style.display = 'block';
        getCoinButton.style.display = 'block';
        getCoinButton.textContent = 'Claim Your Prize';
        
        emailInput.value = ''; 
        companyInput.value = '';
    }
    
    getCoinButton.addEventListener('click', (e) => {
        e.preventDefault(); 
        
        const email = emailInput.value.trim();
        const company = companyInput.value.trim();

        if (email && company) {
            winScreen.innerHTML = `
                <h1 style="color: #4CAF50; font-family: 'Cinzel', serif; font-size: 2.5em; text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);">
                    The Fort Access is GRANTED!
                </h1>
                <p style="font-family: 'Cinzel', serif; font-size: 2em; font-weight: bold; color: gold;">
                    Get your Coin!
                </p>
            `;
        } else {
            alert("Please enter both your email address and company name to sign your certificate.");
        }
    });
    
    initializeGame();
});