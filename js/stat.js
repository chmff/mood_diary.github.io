const statNumContainer = document.querySelector("#stat-num");
const graphicFilter = document.querySelector("#graphic-filter");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const monthYearTitle = document.querySelector("#monthYearTitle");
const overallDay = document.querySelector("#overall-cont");
const avgMood = document.querySelector("#avg-cont");

const moodImages = [
    "media/VERYHAPPY.png",
    "media/HAPPY.png",
    "media/NEUTRAL.png",
    "media/SAD.png",
    "media/AWFUL.png"
];
const months = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

let moodClasses = ["very-happy", "happy", "neutral", "sad", "awful"];

function stat(filterValue) {
    monthYearTitle.textContent = `${months[currentMonth]} ${currentYear}`;

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    statNumContainer.textContent = "";
    let hasMood = false; 
    
    
    for (let day = 1; day <= daysInMonth; day++) {

        let dayCell = document.createElement("div");
        dayCell.classList.add("stat-day");

        let dateKey = `mood_${day}_${currentMonth}_${currentYear}`;
        let savedMood = localStorage.getItem(dateKey);

        let shouldShow = false;
    
        if (savedMood !== null) {
            hasMood = true;
            let moodClass = moodClasses[Number(savedMood)];

            if (filterValue === "all" || filterValue === "") {
                shouldShow = true;
            } else if (filterValue === moodClass) {
                shouldShow = true;
            }
        }

        if (shouldShow) {

            let col = document.createElement("div");
            col.classList.add("col");

            let colorClass = moodClasses[Number(savedMood)];
            col.classList.add(colorClass);
            let moodNumber = Number(savedMood);
            col.style.height = (5 - moodNumber) * 90 + "px";

            dayCell.appendChild(col);

        } else {

            let emptySpace = document.createElement("div");
            emptySpace.style.height = "35px";
            dayCell.appendChild(emptySpace);
        }

        let num = document.createElement("span");

        if (day % 3 === 1 || day === daysInMonth) {
            num.textContent = day;
        } else {
            num.textContent = "·";
        }

        
        dayCell.appendChild(num);
        statNumContainer.appendChild(dayCell);
    }
   if (!hasMood){
            statNumContainer.textContent = "";
            let p = document.createElement("p");
            p.textContent = "Нет данных за этот месяц";
            p.classList.add("no-data-msg");
            statNumContainer.appendChild(p);
        }
}

const minDate = new Date(today.getFullYear() - 1, today.getMonth(), 1);
const maxDate = new Date(today.getFullYear(), today.getMonth(), 1);

prevBtn.addEventListener("click", () => {
    let newDate = new Date(currentYear, currentMonth - 1, 1);
    
    if (newDate >= minDate) {
        currentMonth = newDate.getMonth();
        currentYear = newDate.getFullYear();
        stat(graphicFilter.value);
        getAverage(currentMonth, currentYear);
    }
    
});

nextBtn.addEventListener("click", () => {
    let newDate = new Date(currentYear, currentMonth + 1, 1);
    
    if (newDate <= maxDate) {
        currentMonth = newDate.getMonth();
        currentYear = newDate.getFullYear();
        stat(graphicFilter.value);
        getAverage(currentMonth, currentYear);
    }
    
});

stat("all");

graphicFilter.addEventListener("change", function() {
    let filterValue = graphicFilter.value;
    stat(filterValue);
});

function getAverage(month, year) {
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let sum = 0;
    let count = 0;
    for (let day = 1; day <= daysInMonth; day++){
        let dateKey = `mood_${day}_${month}_${year}`;
        let savedMood = localStorage.getItem(dateKey);

        if(savedMood !== null){
            let moodScore = 5 - Number(savedMood);
            sum += moodScore;
            count++;
            
        }
    }

    avgMood.textContent = "";
    overallDay.textContent = "";

    if(count === 0){
        avgMood.textContent = "Нет данных";
        overallDay.textContent = "Нет данных";
        return;
    }

    let avg = sum / count;
    
    img = document.createElement("img");
    img.className = "avg-emoji";
    if (avg > 4 && avg <= 5){
        img.src = moodImages[0];
    } else if (avg > 3 && avg <= 4) {
        img.src = moodImages[1];
    }  else if (avg > 2 && avg <= 3) {
        img.src = moodImages[2];
    }  else if (avg > 1 && avg <= 2) {
        img.src = moodImages[3];
    } else {
        img.src = moodImages[4];
    }

    let avg_p = document.createElement("p");
    avg_p.textContent = avg.toFixed(1);
    avg_p.className = "avg-score"; 
    
    
    avgMood.appendChild(img);
    avgMood.appendChild(avg_p);

    let count_p = document.createElement("p");
    count_p.textContent = count;
    overallDay.appendChild(count_p);
}

getAverage(currentMonth, currentYear);
