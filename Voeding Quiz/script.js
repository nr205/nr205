const questions = [
    { // Elke vraag is een object met een vraag en meerdere antwoordopties
        question: "Wat is de belangrijkste energiebron van het lichaam tijdens intensieve training?",
        answers: [
            { text: "Vet", correct: false },
            { text: "Koolhydraten", correct: true },
            { text: "Eiwitten", correct: false },
            { text: "Vitaminen", correct: false },
        ]
    },
    { 
        question: "macronutriënten",
        answers: [
            { text: "Voedingsstoffen die in grote hoeveelheden nodig zijn", correct: true },
            { text: "Vitaminen en mineralen", correct: false },
            { text: "Alles wat calorieën bevat", correct: false },
            { text: "Voedingsstoffen die energie leveren", correct: false },
        ]
    },
    { 
        question: "Hoeveel calorieën bevat 1 gram vet?",
        answers: [
            { text: "4", correct: false },
            { text: "7", correct: false },
            { text: "9", correct: true },
            { text: "12", correct: false },
        ]
    },
    { 
        question: "Wat is de aanbevolen eiwitinname voor spieropbouw bij krachttraining (ongeveer)?",
        answers: [
            { text: "0,8 g/kg lichaamsgewicht", correct: false },
            { text: "1,2 g/kg lichaamsgewicht", correct: false },
            { text: "1,6 tot 2,2 g/kg lichaamsgewicht", correct: true },
            { text: "3,0 g/kg lichaamsgewicht", correct: false },
        ]
    },
    { 
        question: "Welke macronutriënt heeft de hoogste verzadigingswaarde?",
        answers: [
            { text: "Koolhydraten", correct: false },
            { text: "Vet", correct: false },
            { text: "Eitwitten", correct: true },
            { text: "Suikers", correct: false },
        ]
    },
    { 
        question: "Hoeveel procent van je lichaamsgewicht bestaat gemiddeld uit water?",
        answers: [
            { text: "30%", correct: false },
            { text: "50%", correct: false },
            { text: "60%", correct: true },
            { text: "80%", correct: false },
        ]
    },
    { 
        question: "Wat is een veelvoorkomend teken van uitdroging tijdens training?",
        answers: [
            { text: "Honger", correct: false },
            { text: "Hoofdpijn", correct: true },
            { text: "Meer Energie", correct: false },
            { text: "Spierpijn", correct: false },
        ]
    },
    { 
        question: "Waarom is natrium belangrijk in sportdranken?",
        answers: [
            { text: "Het geeft energie", correct: false },
            { text: "Het voorkomt kramp en helpt vocht vasthouden", correct: true },
            { text: "Het versnelt vetverbranding", correct: false },
            { text: "Het helpt spiergroei", correct: false },
        ]
    },
    { 
        question: "Wat is een complete eiwitbron?",
        answers: [
            { text: "Bevat alle essentiële aminozuren", correct: true },
            { text: "Bevat veel calorieën", correct: false },
            { text: "Komt alleen uit vlees", correct: false },
            { text: "Wordt snel verteerd", correct: false },
        ]
    },
    { 
        question: "Welke van deze producten bevat het meeste eiwit per 100 gram?",
        answers: [
            { text: "Kipfilet", correct: true },
            { text: "Zalm", correct: false },
            { text: "Eieren", correct: false },
            { text: "Tofu", correct: false },
        ]
    },
    { 
        question: "Wat is de beste timing voor eiwitinname rond een training?",
        answers: [
            { text: "Alleen voor de training", correct: false },
            { text: "Alleen na de training", correct: false },
            { text: "Zowel voor als na de training", correct: true },
            { text: "Alleen s ochtends", correct: false },
        ]
    },
     { 
        question: "Wat doet leucine (een aminozuur) vooral?",
        answers: [
            { text: "Stimuleert spiergroei", correct: true },
            { text: "Bevordert vetverbranding", correct: false },
            { text: "Vermindert spierpijn", correct: false },
            { text: "Verbetert hydratatie", correct: false },
        ]
    },
    { 
        question: "Wat is glycogeen?",
        answers: [
            { text: "Een vorm van opgeslagen vet", correct: false },
            { text: "Een vorm van opgeslagen koolhydraten", correct: true },
            { text: "Een aminozuur", correct: false },
            { text: "Een vitamine", correct: false },
        ]
    },
    { 
        question: "Wat gebeurt er als je te weinig koolhydraten eet tijdens intensieve training?",
        answers: [
            { text: "Je verbrandt meer vet", correct: false },
            { text: "Je krijgt sneller spiervermoeidheid", correct: true },
            { text: "Je bouwt sneller spieren op", correct: false },
            { text: "Je zweet minder", correct: false },
        ]
    },
    { 
        question: "Welke koolhydraten worden het snelst opgenomen?",
        answers: [
            { text: "Volkorenproducten", correct: false },
            { text: "Suikers zoals glucose of dextrose", correct: true },
            { text: "Groenten", correct: false },
            { text: "Havermout", correct: false },
        ]
    },
    { 
        question: "Welke vetten worden als gezonde vetten beschouwd?",
        answers: [
            { text: "Transvetten", correct: false },
            { text: "Verzadigde vetten", correct: false },
            { text: "Onverzadigde vetten", correct: true },
            { text: "Geen enkele vetsoort", correct: false },
        ]
    },
    { 
        question: "Welk vitamine helpt het lichaam om calcium op te nemen?",
        answers: [
            { text: "Vitamine C", correct: false },
            { text: "Vitamine D", correct: true },
            { text: "Vitamine B12", correct: false },
            { text: "Vitamine K", correct: false },
        ]
    },
    { 
        question: "Wat doet creatine vooral in het lichaam?",
        answers: [
            { text: "Helpt bij vetverbranding", correct: false },
            { text: "Verhoogt kracht en explosiviteit", correct: true },
            { text: "Vermindert spierpijn", correct: false },
            { text: "Versnelt herstel na training", correct: false },
        ]
    },
    { 
        question: "Wat is het hoofddoel van een cut in fitness?",
        answers: [
            { text: "Spiermassa vergroten", correct: false },
            { text: "Vetpercentage verlagen", correct: true },
            { text: "Meer eten", correct: false },
            { text: "Uithoudingsvermogen verbeteren", correct: false },
        ]
    },
    { 
        question: "Wat is een veelgemaakte fout tijdens bulken?",
        answers: [
            { text: "Te weinig eten", correct: false },
            { text: "Te veel vetinname", correct: true },
            { text: "Te veel eiwitten", correct: false },
            { text: "Te veel water drinken", correct: false },
        ]
    },
];

// HTML elementen worden opgehaald via hun ID
const questionElement = document.getElementById("question"); // Het element waar de vraag wordt weergegeven
const answerButtons = document.getElementById("answer-button"); // Container voor antwoordknoppen
const nextButton = document.getElementById("next-btn"); // Knop om naar de volgende vraag te gaan
const hintButton = document.getElementById("hint-btn"); // Hint-knop

// Variabelen om de voortgang en score bij te houden
let currentQuestionIndex = 0; // Index van de huidige vraag
let score = 0; // Totale score
let hintUsedThisQuestion = false; // Houd bij of hint al gebruikt is voor huidige vraag
let maxHints = 5; // 50/50 hint
let hintsRemaining = maxHints; // maximale hints


// Start de quiz 
function startQuiz() {
    currentQuestionIndex = 0; // Dit zorgt dat de quiz bij de eerste vraag begint
    score = 0; // Reset score
    hintUsedThisQuestion = false;
    if (hintButton) {
        hintButton.disabled = false;
    }
    nextButton.innerHTML = "Volgende"; // Zet knoptekst op "Volgende"
    showQuestion(); // Toon de eerste vraa
}

// Laat de huidige vraag en bijbehorende antwoorden zien
function showQuestion() {
    resetState(); // Verwijdert vorige antwoorden en reset knop
    hintUsedThisQuestion = false;
    if (hintButton) {
        hintButton.disabled = false;
        hintButton.style.display = "inline-block";
    }

    let currentQuestion = questions[currentQuestionIndex]; // Haal huidige vraag op
    let questionNo = currentQuestionIndex + 1; // Vraagnummer
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question; // Toon vraag

    // Voor elk antwoord een knop aanmaken
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        
        // Voeg data toe als het juiste antwoord is
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        } else {
            button.dataset.correct = "false";
        }

        // Voeg klik Event toe om antwoord te selecteren
        button.addEventListener("click", selectAnswer);
    });
}

// Reset de toestand voor een nieuwe vraag
function resetState() {
    nextButton.style.display = "none"; // Verberg "Volgende"-knop
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild); // Verwijder alle antwoordknoppen
    }
}

// Update selectAnswer functie voor scoring
function selectAnswer(e) {
    const selectedBtn = e.target; // Gekozen knop
    const isCorrect = selectedBtn.dataset.correct === "true"; // Controleer of het juist is

     if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++; // Verhoog score bij 1
    } else {
            selectedBtn.classList.add("incorrect"); 
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true; 
    });

    if (hintButton) hintButton.disabled = true;
    nextButton.style.display = "block";
}

// Update useHint functie met beperkingen
function useHint() {
 if (!hintButton || hintButton.disabled) return;
    // Vind zichtbare, niet-uitgeschakelde onjuiste knoppen
    const incorrectButtons = Array.from(answerButtons.children).filter(b => b.dataset.correct !== "true" && b.style.display !== "none" && !b.disabled);
    
    if (incorrectButtons.length === 0) return;

    // Kies er één willekeurig en verberg hem
    const toRemove = incorrectButtons[Math.floor(Math.random() * incorrectButtons.length)];
    toRemove.style.opacity = "0";
    toRemove.disabled = true;

 // Zorg dat hint slechts 1x per vraag gebruikt kan worden
    hintUsedThisQuestion = true;
    hintButton.disabled = true;
}

// Update showScore functie met statistieken
function showScore() {
    resetState();
    questionElement.innerHTML = `Je hebt ${score} van de ${questions.length} goed!`; // Toon resultaat
    nextButton.innerHTML = "Return to main"; // Tekst knop wijzigen
    nextButton.style.display = "block";
    if (hintButton) hintButton.style.display = "none";
}

// Gaat naar volgende vraag of toont score als quiz voorbij is
function handleNextButton() {
    currentQuestionIndex++; // Ga naar volgende vraag
    if (currentQuestionIndex < questions.length) {
        showQuestion(); // Toon volgende vraag
    } else {
        showScore(); // Toon eindscore
    }
}

// Eventlistener voor nextknop
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton(); // Ga naar volgende vraag
    } else {
        window.location.href = "index.html"; // Ga terug naar de hoofdpagina
    }
});

// Eventlistener voor hint Knop
if (hintButton) {
    hintButton.addEventListener("click", useHint);
}

// Start de quiz automatisch bij laden van script
startQuiz();
