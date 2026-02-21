const state = {
    name: "Guest",
    pronouns: "they/them",
    insightsGathered: 0,
    storyFragments: [],
    completed: new Set(),
    isInEncounter: false
};

const UI = {
    screenCreation: document.getElementById('screen-creation'),
    screenMap: document.getElementById('screen-map'),
    screenEncounter: document.getElementById('screen-encounter'),
    ambientBg: document.getElementById('ambient-bg'),
    sourcesCount: document.getElementById('sources-count'),
    charStage: document.getElementById('char-face'),
    charAura: document.getElementById('char-aura'),
    feedback: document.getElementById('feedback-msg')
};

// 10 Encounters referencing the scholars and required texts without right/wrong answers
const encounters = {
    "0": {
        id: "rubin",
        title: "The Mirror of Kinship",
        author: "Based on Gayle Rubin (1975)",
        bg: "radial-gradient(circle at center, #4c1d95 0%, #0b0c10 60%)",
        color: "#c084fc",
        desc: "A Matchmaker approaches. They view social relations purely as an economy of exchange to secure power. How do you respond to the 'traffic in bodies' for societal order?",
        choices: [
            { text: "Critique the economy from within, revealing how unpaid labor upholds the structure.", face: "joyful", msg: "You subvert the system from its core mechanics.", storyFragment: "When faced with the brutal economy of kinship, you chose to map and expose the hidden labor that sustains it, showing a methodical approach to dismantling patriarchy." },
            { text: "Refuse the exchange entirely, asserting that personal bonds are radically unsellable.", face: "shocked", msg: "You disrupt the market by removing yourself from it.", storyFragment: "When confronted by the sex/gender market, you radically withdrew, asserting your autonomy and refusing to let intimate bonds be commodified." }
        ]
    },
    "1": {
        id: "amadiume",
        title: "The Pre-Colonial Archive",
        author: "Based on Ifi Amadiume (1987) & Maria Lugones (2007)",
        bg: "radial-gradient(circle at center, #b45309 0%, #0b0c10 60%)",
        color: "#fbbf24",
        desc: "The Archivist hands you a form requiring you to select a binary gender. They claim this is the universal, foundational order of the world.",
        choices: [
            { text: "Reference the Igbo 'Male Daughters'. Point out that gender fluidity is historically grounded, not new.", face: "shocked", msg: "You use pre-colonial history as your shield.", storyFragment: "In the archive, you weaponized deep history, proving that colonial binary categories have always been artificial impositions rather than universal truths." },
            { text: "Analyze the form itself. Reject the 'coloniality of gender' that turns humans into check-boxes.", face: "joyful", msg: "You challenge the very act of categorization.", storyFragment: "Instead of answering the archivist, you dismantled the forms themselves, recognizing that the very act of binary categorization is a tool of colonial control." }
        ]
    },
    "2": {
        id: "ahmed",
        title: "The Dinner Table",
        author: "Based on Sara Ahmed (2023)",
        bg: "radial-gradient(circle at center, #be123c 0%, #0b0c10 60%)",
        color: "#fb7185",
        desc: "A Family Member makes a prejudiced remark. The flow of 'happy' conversation continues uninterrupted, relying on your silence.",
        choices: [
            { text: "Willfully break the flow. Embody the Feminist Killjoy and confront the remark aloud.", face: "angry", msg: "The table shatters, but you spark a necessary fire.", storyFragment: "You proudly took on the mantle of the Feminist Killjoy at the dinner table, sacrificing the false glow of 'happiness' to loudly name injustice." },
            { text: "Quietly but visibly disengage, forming a coalition under the table with those marginalized by the joke.", face: "neutral", msg: "You curdle the space silently, creating a pocket of safety.", storyFragment: "Rather than shouting across the table, you practiced quiet but absolute solidarity with the marginalized, establishing a safe, curdled resistance without playing into the instigator's hands." }
        ]
    },
    "3": {
        id: "butler",
        title: "The Stage of Repetition",
        author: "Based on Judith Butler (1990)",
        bg: "radial-gradient(circle at center, #0369a1 0%, #0b0c10 60%)",
        color: "#38bdf8",
        desc: "The Director orders you to rehearse your lines, insisting that your assigned gender script must reflect an 'internal, natural core'.",
        choices: [
            { text: "Exaggerate the performance through drag or hyper-femininity/masculinity to reveal its artificiality.", face: "shocked", msg: "The Director's illusion crumbles in the face of parody.", storyFragment: "On the stage of identity, you used parody and exaggerated performativity to expose gender as nothing more than a highly rehearsed script, rather than an internal truth." },
            { text: "Constantly drop sentences and shift styles, disrupting the repetition required to make the identity stick.", face: "joyful", msg: "Your fluidity makes the strict script impossible to read.", storyFragment: "Refusing to rehearse the expected script, you embraced a chaotic fluidity, shifting your performativity constantly to ensure the institution could never pin you down." }
        ]
    },
    "4": {
        id: "albury",
        title: "The Surveillance Server",
        author: "Based on Kath Albury et al. (2018)",
        bg: "radial-gradient(circle at center, #15803d 0%, #0b0c10 60%)",
        color: "#4ade80",
        desc: "The Data Broker offers you a new 'interactive sensory device'. The fine print notes your private intimate data will be tracked and sold.",
        choices: [
            { text: "Hack the hardware. Modify the device to operate offline, reclaiming the pleasure without the surveillance.", face: "angry", msg: "The Broker loses their data stream.", storyFragment: "When faced with digital surveillance, you became a hacker of intimacy, physically stripping the corporate telemetry from the devices meant to commodify your private life." },
            { text: "Refuse the technology and write a manifesto warning your peers about the 'droning of intimacy'.", face: "joyful", msg: "You prioritize community education and safety.", storyFragment: "You rejected the immediate convenience of the digital intimacy marketplace, choosing instead to educate your community about the insidious nature of data surveillance." }
        ]
    },
    "5": {
        id: "webster",
        title: "The Healing Room",
        author: "Based on Denise C. Webster & Erin C. Dunn (2005)",
        bg: "radial-gradient(circle at center, #0f766e 0%, #0b0c10 60%)",
        color: "#2dd4bf",
        desc: "The Clinician observes your freeze response to an injustice. They prepare to diagnosis you, placing the pathology squarely on your individual mind.",
        choices: [
            { text: "Depathologize yourself aloud. Contextualize your freeze response as a valid survival tactic against a toxic system.", face: "shocked", msg: "You reclaim your psychological autonomy.", storyFragment: "In the clinical space, you fiercely defended your own mind, forcing the medical gaze to recognize your trauma responses as logical survival tactics rather than individual pathologies." },
            { text: "Turn the diagnosis back on the institution. Ask why the environment is hostile enough to produce this trauma.", face: "angry", msg: "You shift the blame from the victim to the system.", storyFragment: "You refused the role of the patient, turning the diagnostic lens back onto the institution itself and demanding to know why the university was designed to be so traumatizing." }
        ]
    },
    "6": {
        id: "lorde_erotic",
        title: "The Core of the Erotic",
        author: "Based on Audre Lorde (1978)",
        bg: "radial-gradient(circle at center, #c2410c 0%, #0b0c10 60%)",
        color: "#fb923c",
        desc: "The Stoic Academic insists that bringing emotion, deep feeling, or passion into your research is inherently irrational and unscholarly.",
        choices: [
            { text: "Embrace the 'erotic' as a profound source of informational power that sterile logic can never access.", face: "shocked", msg: "You validate deep feeling as epistemology.", storyFragment: "Facing academic sterility, you boldly claimed the 'erotic'—your deep passions and feelings—as a necessary, powerful source of knowledge that pure logic cannot reach." },
            { text: "Argue that the concept of 'pure objectivity' is actually just a socially constructed tool used to silence marginalized voices.", face: "neutral", msg: "You deconstruct their 'neutrality'.", storyFragment: "Rather than simply validating your emotions, you successfully argued that 'objective neutrality' is merely a myth—a master's tool designed to exclude messy, lived realities." }
        ]
    },
    "7": {
        id: "kotthoff",
        title: "The Syntax Filter",
        author: "Based on Helga Kotthoff & Damaris Nübling (2018)",
        bg: "radial-gradient(circle at center, #6d28d9 0%, #0b0c10 60%)",
        color: "#c084fc",
        desc: "The Grammarian demands you use traditional, generic linguistic structures, insisting that language simply reflects reality rather than shaping it.",
        choices: [
            { text: "'Undo gender' by actively engineering inclusive syntax and neopronouns in your academic writing.", face: "angry", msg: "You force the language to expand.", storyFragment: "You fought the battle at the level of syntax, actively engineering new pronouns and inclusive language to bend grammar toward justice." },
            { text: "Analyze their speech patterns in real-time, pointing out how their 'neutral' syntax implicitly defaults to patriarchal norms.", face: "shocked", msg: "You reveal the ghost in the machine.", storyFragment: "You turned into a linguistic detective, exposing how the grammarian's insistence on 'neutral' language subtly perpetuated patriarchal and exclusionary realities." }
        ]
    },
    "8": {
        id: "haraway",
        title: "The Network Node",
        author: "Based on Donna Haraway (1985)",
        bg: "radial-gradient(circle at center, #a21caf 0%, #0b0c10 60%)",
        color: "#f0abfc",
        desc: "The Purist romanticizes a return to 'natural' innocence, completely separating humanity from technology, animals, and messy intersectionality.",
        choices: [
            { text: "Embrace the Cyborg identity. Celebrate your existence as an impure, monstrous patchwork of flesh and code.", face: "joyful", msg: "You find strength in being beautifully impure.", storyFragment: "Rejecting the fantasy of biological purity, you joyfully claimed the identity of the Cyborg—a beautifully unholy patchwork of flesh, technology, and intersectional reality." },
            { text: "Critique the concept of 'nature,' explaining how appeals to the natural are often used to oppress queer lives.", face: "neutral", msg: "You dismantle the naturalistic fallacy.", storyFragment: "You took a rigorous philosophical stance against the Purist, proving that the concept of 'nature' has historically been weaponized to criminalize queer and disabled existence." }
        ]
    },
    "9": {
        id: "lorde_tools",
        title: "The Master's House",
        author: "Based on Audre Lorde (1984)",
        bg: "radial-gradient(circle at center, #374151 0%, #0b0c10 60%)",
        color: "#9ca3af",
        desc: "The Master gestures at the systemic walls. 'To win, you must compete, dominate, and conquer me with my own weapons.'",
        choices: [
            { text: "Refuse the weapons entirely. Plant a garden beside his walls until the roots crack the foundation.", face: "joyful", msg: "You build outside his logic.", storyFragment: "In the final confrontation, you refused to pick up the Master's Tools of dominance. Instead, you enacted an emancipatory pedagogy of care, growing something so vibrant that the old walls crumbled on their own." },
            { text: "Gather your peers. Dismantle the walls stone by stone, passing them down the line to build a bridge instead.", face: "shocked", msg: "You repurpose the space through coalition.", storyFragment: "In the ultimate climax, you rejected individual competition, choosing instead to organize a massive coalition that systematically dismantled the Master's House and repurposed its stones into bridges." }
        ]
    }
};

// RPG ENGINE VARIABLES
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const TILE_SIZE = 40;
const MAP_COLS = 20;
const MAP_ROWS = 15;

const tilemap = [
    "WWWWWWWWWWWWWWWWWWWW",
    "W..................W",
    "W..WW...1......2...W",
    "W..WW........WWWW..W",
    "W........0...W..W..W",
    "W..WWWW......WWWW..W",
    "W..W..W............W",
    "W..W3.W....W.......W",
    "W..WWWW....W.4.....W",
    "W..........W.......W",
    "WWWWWW...WWWWWWW...W",
    "W..5..........W....W",
    "W.....6...7...W.8..W",
    "W...W.........W....W",
    "W...WW...9...WW....W",
    "W..................W",
    "WWWWWWWWWWWWWWWWWWWW"
];

let player = { x: 400, y: 300, size: 20, speed: 4 };
const keys = { w: false, a: false, s: false, d: false, ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };

window.addEventListener('keydown', (e) => { if (keys.hasOwnProperty(e.key)) keys[e.key] = true; });
window.addEventListener('keyup', (e) => { if (keys.hasOwnProperty(e.key)) keys[e.key] = false; });

// Update Clock
setInterval(() => {
    const d = new Date();
    document.getElementById('clock').innerText = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}, 1000);

// Init
document.getElementById('btn-start').addEventListener('click', () => {
    const nameInput = document.getElementById('player-name').value.trim();
    const proInput = document.getElementById('player-pronouns').value.trim();

    if (nameInput) state.name = nameInput;
    if (proInput) state.pronouns = proInput;

    document.getElementById('ui-name').innerText = state.name;
    document.getElementById('ui-pronouns').innerText = `(${state.pronouns})`;

    UI.screenCreation.classList.remove('active');
    UI.screenMap.classList.add('active');
    requestAnimationFrame(gameLoop);
});


function isColliding(x, y, size) {
    let col1 = Math.floor((x - size / 2) / TILE_SIZE);
    let col2 = Math.floor((x + size / 2 - 1) / TILE_SIZE);
    let row1 = Math.floor((y - size / 2) / TILE_SIZE);
    let row2 = Math.floor((y + size / 2 - 1) / TILE_SIZE);

    for (let r = row1; r <= row2; r++) {
        for (let c = col1; c <= col2; c++) {
            if (r >= 0 && r < MAP_ROWS && c >= 0 && c < MAP_COLS) {
                if (tilemap[r][c] === 'W') return true;

                let tileChar = tilemap[r][c];
                // Check if it's an encounter
                if (tileChar >= '0' && tileChar <= '9') {
                    if (!state.isInEncounter && !state.completed.has(tileChar)) {
                        startEncounter(tileChar);
                    }
                }
            }
        }
    }
    return false;
}

function updateMap() {
    if (state.isInEncounter) return;

    let dx = 0; let dy = 0;
    if (keys.w || keys.ArrowUp) dy = -1;
    if (keys.s || keys.ArrowDown) dy = 1;
    if (keys.a || keys.ArrowLeft) dx = -1;
    if (keys.d || keys.ArrowRight) dx = 1;

    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
        let length = Math.sqrt(dx * dx + dy * dy);
        dx /= length; dy /= length;
    }

    let nextX = player.x + (dx * player.speed);
    let nextY = player.y + (dy * player.speed);

    if (!isColliding(nextX, player.y, player.size)) player.x = nextX;
    if (!isColliding(player.x, nextY, player.size)) player.y = nextY;
}

function drawMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let r = 0; r < MAP_ROWS; r++) {
        for (let c = 0; c < MAP_COLS; c++) {
            let tile = tilemap[r][c];
            let x = c * TILE_SIZE;
            let y = r * TILE_SIZE;

            if (tile === 'W') {
                ctx.fillStyle = "#1e293b";
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.strokeStyle = "#475569";
                ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
            }
            else if (tile >= '0' && tile <= '9') {
                if (!state.completed.has(tile)) {
                    // Draw glowing encounter orb
                    let enc = encounters[tile];
                    ctx.beginPath();
                    ctx.arc(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 10, 0, Math.PI * 2);
                    ctx.fillStyle = enc.color;
                    ctx.shadowColor = enc.color;
                    ctx.shadowBlur = 15;
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset
                } else {
                    // Finished encounter marker
                    ctx.beginPath();
                    ctx.arc(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 5, 0, Math.PI * 2);
                    ctx.fillStyle = "#4ade80";
                    ctx.fill();
                }
            }
        }
    }

    // Draw Player
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#ffffff";
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;
}

function gameLoop() {
    updateMap();
    drawMap();
    if (!state.isInEncounter) {
        requestAnimationFrame(gameLoop);
    }
}

function startEncounter(key) {
    state.isInEncounter = true;
    keys.w = false; keys.a = false; keys.s = false; keys.d = false;

    const enc = encounters[key];
    UI.screenMap.classList.remove('active');
    UI.screenEncounter.classList.add('active');

    UI.ambientBg.style.background = enc.bg;

    document.getElementById('encounter-title').innerText = enc.title;
    document.getElementById('encounter-desc').innerText = enc.desc;

    setCharEmotion("neutral");
    UI.feedback.className = "feedback hidden";

    const choiceContainer = document.getElementById('encounter-choices');
    choiceContainer.innerHTML = '';

    enc.choices.forEach(c => {
        const btn = document.createElement('button');
        btn.className = 'btn-choice';
        btn.innerText = c.text;
        btn.onclick = () => handleChoice(key, c);
        choiceContainer.appendChild(btn);
    });
}

function setCharEmotion(emotion) {
    UI.charStage.className = `character-face ${emotion}`;
    let auraColor = "rgba(255,255,255,0.1)";
    if (emotion === "angry") auraColor = "rgba(239,68,68,0.2)";
    if (emotion === "joyful") auraColor = "rgba(16,185,129,0.2)";
    if (emotion === "shocked") auraColor = "rgba(59,130,246,0.2)";
    UI.charAura.style.background = `radial-gradient(circle, ${auraColor} 0%, transparent 70%)`;
}

function handleChoice(key, choice) {
    setCharEmotion(choice.face);

    state.completed.add(key);
    state.insightsGathered++;
    state.storyFragments.push(choice.storyFragment);

    showFeedback(choice.msg, "heal"); // Using the green/heal CSS for positive visual feedback
    updateStats();

    const choiceContainer = document.getElementById('encounter-choices');
    choiceContainer.innerHTML = `<button class="btn-choice" style="background:var(--ps5-text); color:black;" onclick="goHub()">Assimilate Knowledge & Continue</button>`;

    if (state.insightsGathered >= 5) {
        setTimeout(triggerEndgame, 1500);
    }
}

function showFeedback(msg, type) {
    UI.feedback.innerText = msg;
    UI.feedback.className = `feedback ${type}`;
}

function goHub() {
    state.isInEncounter = false;
    UI.screenEncounter.classList.remove('active');
    UI.screenMap.classList.add('active');
    UI.ambientBg.style.background = "radial-gradient(circle at center, #1e293b 0%, #0b0c10 40%)";

    // Bounce player back
    player.y += 15;
    requestAnimationFrame(gameLoop);
}

function updateStats() {
    UI.sourcesCount.innerText = `${state.insightsGathered} / 5`;
}

function triggerEndgame() {
    state.isInEncounter = true; // Pause map physics just in case
    let finalStory = `<strong>The Campus Narrative of ${state.name} (${state.pronouns}):</strong><br><br>`;

    // Stitch fragments into paragraphs
    state.storyFragments.forEach(fragment => {
        finalStory += fragment + " ";
    });

    finalStory += "<br><br>You demonstrated that emancipatory pedagogy is not a single path, but an overlapping patchwork of deliberate choices.";

    document.getElementById('story-block').innerHTML = finalStory;
    document.getElementById('transition-title').innerText = "Module 1 Complete: The Campus";
    document.getElementById('overlay-transition').classList.add('active');

    startTimer(20, startGame2);
}

// -----------------------------------------
// GAME TRANSITION TIMER LOGIC
// -----------------------------------------
let timerInterval = null;
let currentTimerTarget = null;

function startTimer(seconds, targetFunction) {
    if (timerInterval) clearInterval(timerInterval);
    document.getElementById('transition-timer-wrapper').style.display = 'block';
    document.getElementById('btn-skip-timer').innerText = "Override Timer & Start Now";

    let timeLeft = seconds;
    const tSpan = document.getElementById('transition-timer');
    tSpan.innerText = timeLeft;
    currentTimerTarget = targetFunction;

    document.getElementById('btn-skip-timer').onclick = () => {
        clearInterval(timerInterval);
        if (currentTimerTarget) currentTimerTarget();
    };

    timerInterval = setInterval(() => {
        timeLeft--;
        tSpan.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (currentTimerTarget) currentTimerTarget();
        }
    }, 1000);
}

function clearTimer() {
    if (timerInterval) clearInterval(timerInterval);
}

// -----------------------------------------
// GAME 2: THE BRICK WALLS (BREAKOUT)
// -----------------------------------------
function startGame2() {
    clearTimer();
    document.getElementById('overlay-transition').classList.remove('active');
    UI.screenMap.classList.remove('active');
    UI.screenEncounter.classList.remove('active');

    document.getElementById('screen-game2').classList.add('active');
    initBreakout();
}

const canvas2 = document.getElementById('breakout-canvas');
const ctx2 = canvas2.getContext('2d');

let breakoutQuotes = [
    "'The master's tools will never dismantle the master's house.' - Lorde",
    "'Anger is loaded with information and energy.' - Lorde",
    "'The personal is political.'",
    "'To be a killjoy is to point out the problem.' - Ahmed",
    "'Curdling is a practice of resistance.' - Lugones",
    "'Situated knowledges require partial perspectives.' - Haraway",
    "'Gender is a performance, a repetition of acts.' - Butler",
    "'We must recognize the political economy of sex.' - Rubin"
];

let breakout = {
    active: false,
    x: 400, y: 400,
    dx: 4, dy: -4,
    ballRadius: 10,
    paddleHeight: 15,
    paddleWidth: 120,
    paddleX: 340,
    bricks: [],
    brickRowCount: 4,
    brickColumnCount: 8,
    brickWidth: 80,
    brickHeight: 30,
    brickPadding: 15,
    brickOffsetTop: 50,
    brickOffsetLeft: 30,
    score: 0,
    lastQuote: ""
};

function initBreakout() {
    breakout.active = true;
    breakout.score = 0;
    breakout.x = canvas2.width / 2;
    breakout.y = canvas2.height - 30;
    breakout.dx = 4 + Math.random();
    breakout.dy = -4;
    breakout.paddleX = (canvas2.width - breakout.paddleWidth) / 2;

    for (let c = 0; c < breakout.brickColumnCount; c++) {
        breakout.bricks[c] = [];
        for (let r = 0; r < breakout.brickRowCount; r++) {
            breakout.bricks[c][r] = { x: 0, y: 0, status: 1 };
        }
    }

    requestAnimationFrame(drawBreakout);
}

function collisionDetection() {
    for (let c = 0; c < breakout.brickColumnCount; c++) {
        for (let r = 0; r < breakout.brickRowCount; r++) {
            let b = breakout.bricks[c][r];
            if (b.status === 1) {
                if (breakout.x > b.x && breakout.x < b.x + breakout.brickWidth && breakout.y > b.y && breakout.y < b.y + breakout.brickHeight) {
                    breakout.dy = -breakout.dy;
                    b.status = 0;
                    breakout.score++;

                    // Show random quote
                    breakout.lastQuote = breakoutQuotes[Math.floor(Math.random() * breakoutQuotes.length)];
                    let fb = document.getElementById('breakout-feedback');
                    fb.innerText = breakout.lastQuote;
                    fb.className = "feedback heal active";
                    fb.classList.remove('hidden');

                    // We don't hide the quote until the next hit, so it's readable

                    if (breakout.score === breakout.brickRowCount * breakout.brickColumnCount) {
                        setTimeout(endBreakout, 500);
                    }
                }
            }
        }
    }
}

function drawBreakout() {
    if (!breakout.active) return;
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);

    // Draw Bricks
    for (let c = 0; c < breakout.brickColumnCount; c++) {
        for (let r = 0; r < breakout.brickRowCount; r++) {
            if (breakout.bricks[c][r].status === 1) {
                let brickX = (c * (breakout.brickWidth + breakout.brickPadding)) + breakout.brickOffsetLeft;
                let brickY = (r * (breakout.brickHeight + breakout.brickPadding)) + breakout.brickOffsetTop;
                breakout.bricks[c][r].x = brickX;
                breakout.bricks[c][r].y = brickY;
                ctx2.beginPath();
                ctx2.rect(brickX, brickY, breakout.brickWidth, breakout.brickHeight);
                ctx2.fillStyle = "#475569"; // Rigid Grey
                ctx2.fill();
                ctx2.strokeStyle = "#1e293b";
                ctx2.stroke();
                ctx2.closePath();
            }
        }
    }

    // Draw ball
    ctx2.beginPath();
    ctx2.arc(breakout.x, breakout.y, breakout.ballRadius, 0, Math.PI * 2);
    ctx2.fillStyle = "#fb7185"; // Killjoy Pink
    ctx2.shadowColor = "#fb7185";
    ctx2.shadowBlur = 15;
    ctx2.fill();
    ctx2.shadowBlur = 0;
    ctx2.closePath();

    // Draw paddle
    ctx2.beginPath();
    ctx2.rect(breakout.paddleX, canvas2.height - breakout.paddleHeight, breakout.paddleWidth, breakout.paddleHeight);
    ctx2.fillStyle = "#38bdf8"; // Fluid Blue
    ctx2.fill();
    ctx2.closePath();

    collisionDetection();

    if (breakout.x + breakout.dx > canvas2.width - breakout.ballRadius || breakout.x + breakout.dx < breakout.ballRadius) {
        breakout.dx = -breakout.dx;
    }
    if (breakout.y + breakout.dy < breakout.ballRadius) {
        breakout.dy = -breakout.dy;
    } else if (breakout.y + breakout.dy > canvas2.height - breakout.ballRadius) {
        if (breakout.x > breakout.paddleX && breakout.x < breakout.paddleX + breakout.paddleWidth) {
            breakout.dy = -breakout.dy;
            let hitPoint = breakout.x - (breakout.paddleX + breakout.paddleWidth / 2);
            breakout.dx = hitPoint * 0.15;
        } else {
            // Ball fell out. Fehlerfreundlich! Reset gracefully.
            breakout.x = canvas2.width / 2;
            breakout.y = canvas2.height / 2;
            breakout.dy = -4;
            breakout.dx = 4;
            let fb = document.getElementById('breakout-feedback');
            fb.innerText = "The wall stands, but you can always try again. Fehlerfreundlich!";
            fb.className = "feedback neutral active";
            fb.classList.remove('hidden');
            setTimeout(() => { fb.classList.add('hidden'); }, 3000);
        }
    }

    if ((keys.d || keys.ArrowRight) && breakout.paddleX < canvas2.width - breakout.paddleWidth) {
        breakout.paddleX += 7;
    } else if ((keys.a || keys.ArrowLeft) && breakout.paddleX > 0) {
        breakout.paddleX -= 7;
    }

    breakout.x += breakout.dx;
    breakout.y += breakout.dy;

    requestAnimationFrame(drawBreakout);
}

function endBreakout() {
    breakout.active = false;
    document.getElementById('overlay-transition').classList.add('active');
    document.getElementById('transition-title').innerText = "Module 2 Complete: The Wall is Shattered";
    document.getElementById('story-block').innerHTML = "Through persistent, repetitive action, you broke down the rigid institutional barriers. The monolithic grey structure has given way to a porous, vibrant patchwork of possibilities.";

    startTimer(20, startGame3);
}

// -----------------------------------------
// GAME 3: CURDLING CONNECTION (PUZZLE)
// -----------------------------------------
function startGame3() {
    clearTimer();
    document.getElementById('overlay-transition').classList.remove('active');
    document.getElementById('screen-game2').classList.remove('active');
    document.getElementById('screen-game3').classList.add('active');
    initCurdle();
}

const canvas3 = document.getElementById('surv-canvas');
const ctx3 = canvas3.getContext('2d');

let curdle = {
    active: false,
    nodes: [],
    connections: [],
    selectedNode: null,
    mouseX: 0,
    mouseY: 0
};

// Generate random nodes
function initCurdle() {
    curdle.active = true;
    curdle.nodes = [];
    curdle.connections = [];

    // We want 7 interconnected fragments
    const colors = ["#fb7185", "#38bdf8", "#4ade80", "#fbbf24", "#c084fc", "#f0abfc", "#fb923c"];
    const labels = ["Race", "Gender", "Class", "Sexuality", "Ability", "Erotic", "Labor"];

    for (let i = 0; i < 7; i++) {
        curdle.nodes.push({
            id: i,
            x: 100 + Math.random() * 600,
            y: 100 + Math.random() * 300,
            color: colors[i],
            label: labels[i]
        });
    }

    requestAnimationFrame(drawCurdle);
}

// Global mouse listener attached to canvas3
canvas3.addEventListener('mousemove', (e) => {
    if (!curdle.active) return;
    const rect = canvas3.getBoundingClientRect();
    curdle.mouseX = e.clientX - rect.left;
    curdle.mouseY = e.clientY - rect.top;
});

canvas3.addEventListener('mousedown', (e) => {
    if (!curdle.active) return;
    const rect = canvas3.getBoundingClientRect();
    let mx = e.clientX - rect.left;
    let my = e.clientY - rect.top;

    // Check if clicked a node
    let clickedNode = null;
    curdle.nodes.forEach(n => {
        let dist = Math.sqrt((mx - n.x) ** 2 + (my - n.y) ** 2);
        if (dist < 30) clickedNode = n;
    });

    if (clickedNode) {
        if (!curdle.selectedNode) {
            curdle.selectedNode = clickedNode; // Start line
        } else {
            // End line
            if (curdle.selectedNode.id !== clickedNode.id) {
                // Check if connection already exists
                let exists = curdle.connections.some(c =>
                    (c.n1 === curdle.selectedNode.id && c.n2 === clickedNode.id) ||
                    (c.n2 === curdle.selectedNode.id && c.n1 === clickedNode.id)
                );

                if (!exists) {
                    curdle.connections.push({ n1: curdle.selectedNode.id, n2: clickedNode.id });
                }
            }
            curdle.selectedNode = null; // Reset
            checkCurdleWin();
        }
    } else {
        curdle.selectedNode = null; // clicked empty space, cancel
    }
});

function drawCurdle() {
    if (!curdle.active) return;
    ctx3.clearRect(0, 0, canvas3.width, canvas3.height);

    // Draw existing connections
    ctx3.lineWidth = 4;
    curdle.connections.forEach(c => {
        let n1 = curdle.nodes.find(n => n.id === c.n1);
        let n2 = curdle.nodes.find(n => n.id === c.n2);
        if (n1 && n2) {
            ctx3.beginPath();
            ctx3.moveTo(n1.x, n1.y);
            ctx3.lineTo(n2.x, n2.y);
            ctx3.strokeStyle = "rgba(255,255,255,0.4)";
            ctx3.stroke();
            ctx3.closePath();
        }
    });

    // Draw current active line
    if (curdle.selectedNode) {
        ctx3.beginPath();
        ctx3.moveTo(curdle.selectedNode.x, curdle.selectedNode.y);
        ctx3.lineTo(curdle.mouseX, curdle.mouseY);
        ctx3.strokeStyle = curdle.selectedNode.color;
        ctx3.lineWidth = 4;
        ctx3.stroke();
        ctx3.closePath();
    }

    // Draw Nodes
    curdle.nodes.forEach(n => {
        ctx3.beginPath();
        ctx3.arc(n.x, n.y, 25, 0, Math.PI * 2);
        ctx3.fillStyle = n.color;
        ctx3.fill();
        ctx3.strokeStyle = "#fff";
        ctx3.lineWidth = 2;
        ctx3.stroke();

        ctx3.fillStyle = "#fff";
        ctx3.font = "14px Outfit";
        ctx3.textAlign = "center";
        ctx3.fillText(n.label, n.x, n.y - 35);
        ctx3.closePath();

        if (curdle.selectedNode && curdle.selectedNode.id === n.id) {
            ctx3.beginPath();
            ctx3.arc(n.x, n.y, 35, 0, Math.PI * 2);
            ctx3.strokeStyle = "rgba(255,255,255,0.5)";
            ctx3.stroke();
        }
    });

    requestAnimationFrame(drawCurdle);
}

function checkCurdleWin() {
    // A spanning tree requires at least n-1 edges. Or to make it messy, let's say they just need 10 connections total.
    if (curdle.connections.length >= 7) {
        endCurdle();
    }
}

function endCurdle() {
    curdle.active = false;
    document.getElementById('overlay-transition').classList.add('active');
    document.getElementById('transition-title').innerText = "Module 3 Complete: Coalition Secured";
    document.getElementById('story-block').innerHTML = "You refused to split your identity into pure categories. By embracing a messy, 'curdled' framework, you have built an unbreakable coalition of solidarity.<br><br>The house is dismantled. The community is built.";

    document.getElementById('transition-timer-wrapper').style.display = 'none';
    document.getElementById('btn-skip-timer').innerText = "Return to Start Screen";
    document.getElementById('btn-skip-timer').onclick = () => { location.reload(); };
}

// -----------------------------------------
// INVENTORY/PATH CHECK
// -----------------------------------------
document.getElementById('btn-inventory').addEventListener('click', () => {
    const list = document.getElementById('inventory-list');
    list.innerHTML = state.storyFragments.length ? '' : '<li><em>You have not made any choices yet. Walk through the campus.</em></li>';

    state.storyFragments.forEach((s, index) => {
        list.innerHTML += `<li style="font-size: 0.95rem;"><strong>Insight ${index + 1}:</strong> ${s}</li>`;
    });
    document.getElementById('overlay-inventory').classList.add('active');
});

document.getElementById('btn-close-inv').addEventListener('click', () => {
    document.getElementById('overlay-inventory').classList.remove('active');
});
