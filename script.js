class LimerickGenerator {
    constructor() {
        this.word1Input = document.getElementById('word1');
        this.word2Input = document.getElementById('word2');
        this.word3Input = document.getElementById('word3');
        this.generateBtn = document.getElementById('generate-btn');
        this.funnyContainer = document.getElementById('funny-limerick');
        this.sadContainer = document.getElementById('sad-limerick');
        
        this.initializeEventListeners();
        this.initializeTemplates();
    }

    initializeEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generateLimericks());
        
        [this.word1Input, this.word2Input, this.word3Input].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.generateLimericks();
                }
            });
            
            input.addEventListener('input', () => {
                this.updateGenerateButton();
            });
        });
        
        this.updateGenerateButton();
    }

    updateGenerateButton() {
        const hasAllWords = this.word1Input.value.trim() && 
                           this.word2Input.value.trim() && 
                           this.word3Input.value.trim();
        
        this.generateBtn.disabled = !hasAllWords;
        this.generateBtn.textContent = hasAllWords ? 
            '✨ Generate Limericks ✨' : 
            'Enter all three words first';
    }

    initializeTemplates() {
        this.funnyTemplates = [
            "There once was a {word1} from France,\nWho {word2}ed all over the place,\nIt {word3}ed with glee,\nFor all to see,\nAnd won the most ridiculous race!",
            "A {word1} decided to {word2},\nWhile {word3}ing without any care,\nIt slipped and it slid,\nLike a mischievous kid,\nAnd landed right up in the air!",
            "There lived a young {word1} named Pete,\nWhose {word2}ing was really quite neat,\nHe {word3}ed all day,\nIn a silly way,\nAnd made everyone laugh on the street!",
            "A {word1} with a {word2} so bright,\nWould {word3} from morning till night,\nIt giggled and played,\nNever once was afraid,\nWhat a wonderfully funny sight!",
            "In a town where the {word1}s all {word2},\nLived one who could {word3} with flair,\nIt danced on its head,\nThen jumped out of bed,\nAnd caused quite a hilarious scare!"
        ];

        this.sadTemplates = [
            "A lonely {word1} sat in the rain,\nIts {word2} filled with sorrow and pain,\nIt {word3}ed in vain,\nAgain and again,\nBut joy would not come back again.",
            "There once was a {word1} so blue,\nWhose {word2} had bid its adieu,\nIt {word3}ed each night,\nTill morning light,\nWith tears like the morning dew.",
            "A {word1} lost its {word2} one day,\nAnd watched as it faded away,\nIt {word3}ed alone,\nWith heart turned to stone,\nIn silence it chose to stay.",
            "In shadows a {word1} would {word2},\nRemembering days that were fair,\nIt {word3}ed with grief,\nSeeking relief,\nBut found only emptiness there.",
            "A {word1} once knew how to {word2},\nBefore sorrow came knocking at door,\nNow it {word3}s in despair,\nWith nobody there,\nNot like it was happy before."
        ];
    }

    generateLimericks() {
        const word1 = this.word1Input.value.trim().toLowerCase();
        const word2 = this.word2Input.value.trim().toLowerCase();
        const word3 = this.word3Input.value.trim().toLowerCase();

        if (!word1 || !word2 || !word3) {
            alert('Please enter all three words!');
            return;
        }

        this.showLoading();

        setTimeout(() => {
            const funnyLimerick = this.createLimerick(word1, word2, word3, 'funny');
            const sadLimerick = this.createLimerick(word1, word2, word3, 'sad');

            this.displayLimerick(funnyLimerick, this.funnyContainer);
            this.displayLimerick(sadLimerick, this.sadContainer);
        }, 1000);
    }

    createLimerick(word1, word2, word3, mood) {
        const templates = mood === 'funny' ? this.funnyTemplates : this.sadTemplates;
        const template = templates[Math.floor(Math.random() * templates.length)];
        
        let limerick = template;
        
        limerick = limerick.replace(/{word1}/g, this.adaptWord(word1, mood));
        limerick = limerick.replace(/{word2}/g, this.adaptWord(word2, mood));
        limerick = limerick.replace(/{word3}/g, this.adaptWord(word3, mood));

        return limerick;
    }

    adaptWord(word, mood) {
        const variations = Math.random();
        
        if (mood === 'funny') {
            if (variations < 0.3) return word + "ing";
            if (variations < 0.6) return "silly " + word;
            if (variations < 0.8) return word + " that giggled";
        } else {
            if (variations < 0.3) return word + "ing";
            if (variations < 0.6) return "lonely " + word;
            if (variations < 0.8) return word + " that wept";
        }
        
        return word;
    }

    showLoading() {
        const loadingHTML = '<div class="loading"></div>Crafting your limericks...';
        
        this.funnyContainer.querySelector('.limerick-content').innerHTML = loadingHTML;
        this.sadContainer.querySelector('.limerick-content').innerHTML = loadingHTML;
    }

    displayLimerick(limerick, container) {
        const content = container.querySelector('.limerick-content');
        content.innerHTML = `<div class="limerick-text fade-in">${limerick}</div>`;
        
        container.classList.add('fade-in');
        
        setTimeout(() => {
            container.classList.remove('fade-in');
        }, 500);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new LimerickGenerator();
    console.log('🎭 Limerick Generator loaded successfully!');
});