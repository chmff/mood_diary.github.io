const todayContainer = document.querySelector("#today");
const todayfeeling = document.querySelector("#todayfeeling");
const writeContainer = document.querySelector("#write");
const moodResult = document.querySelector("#mood-result");
const imgContainer = document.querySelector("#img-cont");
const writeResult = document.querySelector("#write-result");
const moodImg = document.querySelectorAll(".moodImg");
const writeFeeling = document.querySelector("#writeFeeling");
const writeBtn = document.querySelector("#writeBtn");
const moodText = document.querySelector("#mood");

const date = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric', 
    month: 'long', 
    weekday: 'long'
});
todayContainer.textContent = `Сегодня ${date.format(new Date())}`;

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let currentKey = `note_${today.getDate()}_${currentMonth}_${currentYear}`;

const moodImagesData = [
    { src: "media/VERYHAPPY.png", text: "Отлично" },
    { src: "media/HAPPY.png", text: "Хорошо" },
    { src: "media/NEUTRAL.png", text: "Нормально" },
    { src: "media/SAD.png", text: "Плохо" },
    { src: "media/AWFUL.png", text: "Ужасно" }
];

function restoreImages() {
    imgContainer.textContent = "";
    todayfeeling.textContent = "Ваше настроение сегодня?";
    
    moodImagesData.forEach(data => {
        let newImg = document.createElement("img");
        newImg.src = data.src;
        newImg.classList.add("moodImg");
        imgContainer.appendChild(newImg);
    });
}

function initMoodImages() {
    let todayKey = `mood_${today.getDate()}_${currentMonth}_${currentYear}`;
    let savedMoodIndex = localStorage.getItem(todayKey);

    const moodImg = document.querySelectorAll(".moodImg");

    if (savedMoodIndex !== null) {
        let index = Number(savedMoodIndex);

        moodImg.forEach((img, i) => {
            if (i === index) {
                img.classList.add('active');
            } else {
                img.remove();
            }
        });

        todayfeeling.textContent = ""; 
        let feelingDesc = document.createElement("p");
        feelingDesc.textContent = moodImagesData[index].text;
        moodText.appendChild(feelingDesc);
        for(let i = 0; i < 3; i++){
            let redact = document.createElement("div");
            redact.classList.add("redact");
            moodResult.appendChild(redact);

            redact.addEventListener("click", () => {
                let redactBtn = document.createElement("div");
                redactBtn.classList.add("redactBtn");
                redactBtn.textContent = "Изменить";
                moodResult.appendChild(redactBtn);

                redactBtn.addEventListener("click", () => {
                    localStorage.removeItem(todayKey);
                    moodResult.textContent = "";
                    moodText.textContent = "";
                    restoreImages(); 
                    initMoodImages();
                });
            });
        }

    } else {
        moodImg.forEach((img, index) => {
            img.addEventListener("click", () => {
                moodText.textContent = "";
                moodResult.textContent = "";

                moodImg.forEach(noImg => {
                    if (noImg !== img) {
                        noImg.remove();
                    }
                });
                
                img.classList.add('active');
                todayfeeling.textContent = "";

                let userMood = moodImagesData[index].text;
                let feelingDesc = document.createElement("p");
                feelingDesc.textContent = userMood;
                moodText.appendChild(feelingDesc);

                let todayKey = `mood_${today.getDate()}_${currentMonth}_${currentYear}`;
                localStorage.setItem(todayKey, index);

                for(let i = 0; i < 3; i++){
                    let redact = document.createElement("div");
                    redact.classList.add("redact");
                    moodResult.appendChild(redact);

                    redact.addEventListener("click", () => {
                        let redactBtn = document.createElement("div");
                        redactBtn.classList.add("redactBtn");
                        redactBtn.textContent = "Изменить";
                        moodResult.appendChild(redactBtn);

                        redactBtn.addEventListener("click", () => {
                            localStorage.removeItem(todayKey);
                            moodResult.textContent = "";
                            moodText.textContent = "";
                            restoreImages(); 
                            initMoodImages();
                        });
                    });
                }
            });  
        });
    }
}

function addWriteCircles() {
    writeResult.textContent = "";
    for(let i = 0; i < 3; i++){
        let redact = document.createElement("div");
        redact.classList.add("redact");
        writeResult.appendChild(redact);
        
        redact.addEventListener("click", () => {
            let redactBtn = document.createElement("div");
            redactBtn.classList.add("redactBtn");
            redactBtn.textContent = "Изменить";
            writeResult.appendChild(redactBtn);
            
            redactBtn.addEventListener("click", () => {
                localStorage.removeItem(currentKey);
                writeResult.textContent = "";
                restoreWrite();
            });
        });
    }
}

function restoreWrite() {
    writeContainer.textContent = "";
    writeResult.textContent = "";

    let savedNote = localStorage.getItem(currentKey);

    if (savedNote) {
        let writeDesc = document.createElement("p");
        writeDesc.textContent = savedNote;
        writeContainer.appendChild(writeDesc);
        addWriteCircles();
    } else {
        let newWriteArea = document.createElement("textarea");
        let newWriteBtn = document.createElement("button");
        newWriteArea.id = 'writeFeeling';
        newWriteBtn.id = 'writeBtn';
        newWriteBtn.textContent = "Сохранить";
        newWriteArea.placeholder = "Напишите, как прошел ваш день...";

        newWriteArea.maxLength = 200;

        writeContainer.appendChild(newWriteArea);
        writeContainer.appendChild(newWriteBtn);

        let counter = document.createElement("span");
        counter.textContent = "0/200";
        writeContainer.appendChild(counter);
        let p = document.createElement("p");
        p.textContent = "Вы достигли лимита в 200 символов";
        p.style.display = "none";
        writeContainer.appendChild(p);
        newWriteArea.addEventListener("input", () => {
            if (newWriteArea.value.length > 200){
                newWriteArea.value = newWriteArea.value.slice(0, 200);
                counter.style.color = "red";   
            }
            counter.textContent = `${newWriteArea.value.length}/200`;
            if (newWriteArea.value.length === 200){
                counter.style.color = "red";
                p.style.display = "block";
            } else {
                counter.style.color = "black";
                p.style.display = "none";
            }
        })

        newWriteBtn.addEventListener("click", () => {
            let text = newWriteArea.value.trim();
            if (text === "") return;

            writeContainer.textContent = "";
            let writeDesc = document.createElement("p");
            writeDesc.textContent = text;
            writeContainer.appendChild(writeDesc);
            localStorage.setItem(currentKey, text);
            addWriteCircles();
        });
    }
}

writeBtn.addEventListener("click", () => {
    if (writeFeeling.value.trim() === "") {
        return;
    }

    let writeDesc = document.createElement("p");
    writeDesc.textContent = writeFeeling.value;
    writeContainer.appendChild(writeDesc);
    writeFeeling.remove();
    writeBtn.remove();
    localStorage.setItem(currentKey, writeDesc.textContent);

    addWriteCircles();
})

initMoodImages();
restoreWrite(); 
