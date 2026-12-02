
// =====================================
// JAGSO TECH - HTML COURSE JAVASCRIPT
// =====================================

// EDITOR ELEMENTS
const htmlEditor = document.getElementById("htmlCode");
const cssEditor = document.getElementById("cssCode");
const jsEditor = document.getElementById("jsCode");
const output = document.getElementById("output");

// SAVE ORIGINAL CODE
const originalCode = {
    html: htmlEditor.value,
    css: cssEditor.value,
    js: jsEditor.value
};


// =====================================
// 1. EDITOR TABS
// =====================================

document.querySelectorAll(".tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll(".tab").forEach(button => {
            button.classList.remove("active");
        });

        tab.classList.add("active");

        htmlEditor.hidden = tab.dataset.tab !== "html";
        cssEditor.hidden = tab.dataset.tab !== "css";
        jsEditor.hidden = tab.dataset.tab !== "js";

    });

});


// =====================================
// 2. RUN CODE
// =====================================

function runCode() {

    const html = htmlEditor.value;
    const css = cssEditor.value;
    const js = jsEditor.value;

    const combinedCode = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>${css}</style>
        </head>

        <body>
            ${html}

            <script>
                ${js}
            <\/script>

        </body>
        </html>
    `;

    output.srcdoc = combinedCode;

}

document.getElementById("runBtn").addEventListener("click", runCode);


// =====================================
// 3. RESET CODE
// =====================================

document.getElementById("resetBtn").addEventListener("click", () => {

    htmlEditor.value = originalCode.html;
    cssEditor.value = originalCode.css;
    jsEditor.value = originalCode.js;

    runCode();

});


// RUN INITIAL CODE
runCode();


// =====================================
// 4. QUIZ SYSTEM
// =====================================

document.querySelectorAll(".quiz-option").forEach(option => {

    option.addEventListener("click", () => {

        const result = document.getElementById("quizResult");

        document.querySelectorAll(".quiz-option").forEach(button => {
            button.classList.remove("selected");
        });

        option.classList.add("selected");

        if (option.dataset.answer === "correct") {

            result.textContent =
                "Correct! HTML = HyperText Markup Language.";

            result.style.color = "#49e5b2";

        } else {

            result.textContent = "Not quite. Try again!";

            result.style.color = "#ff9292";

        }

    });

});


// =====================================
// 5. LESSON COMPLETION
// =====================================

document.getElementById("completeBtn").addEventListener("click", () => {

    const button = document.getElementById("completeBtn");

    button.textContent = "✓ Lesson Completed!";
    button.disabled = true;

    document.getElementById("progressText").textContent = "5%";

    document.getElementById("progressFill").style.width = "5%";

});


// =====================================
// 6. HINDI - ENGLISH LANGUAGE SWITCH
// =====================================

const translations = {

    en: {
        title: 'What is <span class="gradient">HTML?</span>',

        subtitle:
            "Understand the foundation of every website with simple explanations and practical coding.",

        intro:
            "1. Introduction to HTML",

        introText:
            "HTML stands for HyperText Markup Language. It is the standard markup language used to create the structure of web pages. It tells the browser how content should be organized."
    },

    hi: {
        title: '<span class="gradient">HTML</span> क्या है?',

        subtitle:
            "सरल उदाहरण और प्रैक्टिकल कोडिंग से हर वेबसाइट की बुनियाद समझें।",

        intro:
            "1. HTML का परिचय",

        introText:
            "HTML का पूरा नाम HyperText Markup Language है। इसका उपयोग वेब पेज की संरचना बनाने के लिए किया जाता है। यह ब्राउज़र को बताता है कि कंटेंट कैसे व्यवस्थित करना है।"
    }

};


function setLanguage(language) {

    const data = translations[language];

    document.getElementById("pageTitle").innerHTML = data.title;

    document.getElementById("pageSubtitle").textContent =
        data.subtitle;

    document.getElementById("introHeading").textContent =
        data.intro;

    document.getElementById("introText").textContent =
        data.introText;

    document.getElementById("enBtn").classList.toggle(
        "active",
        language === "en"
    );

    document.getElementById("hiBtn").classList.toggle(
        "active",
        language === "hi"
    );

}


document.getElementById("enBtn").addEventListener("click", () => {
    setLanguage("en");
});

document.getElementById("hiBtn").addEventListener("click", () => {
    setLanguage("hi");
});


// =====================================
// 7. SIDEBAR LESSON SELECTION
// =====================================

document.querySelectorAll(".lesson-link").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelectorAll(".lesson-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (link.textContent.trim() !== "1. What is HTML?") {

            alert(
                "This lesson's full content is coming soon. We are currently building the HTML Introduction lesson."
            );

        }

    });

});
