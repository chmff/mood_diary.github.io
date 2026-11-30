const daysGrid = document.querySelector("#daysGrid");
const monthYearTitle = document.querySelector("#monthYearTitle");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const plusContainer = document.querySelector("#plus-container");
const moodImg = document.querySelectorAll(".moodImg");
const searchBtn = document.querySelector("#searchBtn");
const searchArea = document.querySelector("#searchArea");
const searchContainer = document.querySelector("#search-cont");

let currentDate = new Date();

const months = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const moodImages = [
    "media/VERYHAPPY.png",
    "media/HAPPY.png",
    "media/NEUTRAL.png",
    "media/SAD.png",
    "media/AWFUL.png"
];

function renderCalendar() {
    daysGrid.textContent = "";
    let savedImgIndex = localStorage.getItem("img");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYearTitle.textContent = `${months[month]} ${year}`;

    let firstDay = new Date(year, month, 1).getDay();

    if (firstDay === 0) firstDay = 7; 
    firstDay = firstDay - 1;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
        let emptyCell = document.createElement("div");
        emptyCell.classList.add("day-cell", "empty");
        daysGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        let cell = document.createElement("div");
        cell.classList.add("day-cell");

        if (day == today.getDate() && month == today.getMonth() && year == today.getFullYear()){
            cell.classList.add("today");
        }

        let currentDateKey = `mood_${day}_${month}_${year}`;
        let savedMoodDay = localStorage.getItem(currentDateKey);
        let img;

        if (savedMoodDay !== null) {
            img = document.createElement("img");
            img.src = moodImages[savedMoodDay];

        } else if ((day == today.getDate() && month == today.getMonth() && year == today.getFullYear())
             && savedImgIndex !== null && moodImages[savedImgIndex]) { 
            img = document.createElement("img");
            img.src = moodImages[savedImgIndex];
            
        } else {
            let plus = document.createElement("div");
            plus.classList.add("day-plus");
            plus.textContent = "+";
            cell.appendChild(plus);
            plus.addEventListener("click", () => {
                let clickedDate = new Date(year, month, day);
                let realToday = new Date();
                if (clickedDate > realToday) return;

                plusContainer.classList.add("active");
                plusContainer.setAttribute("currentDay", day);
                plusContainer.setAttribute("currentMonth", month);
                plusContainer.setAttribute("currentYear", year);
})
        }

        if(img != null){
            img.classList.add("day-mood-img");
            cell.appendChild(img);
            img.addEventListener("click", () => {
                localStorage.removeItem(currentDateKey);
                if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                    localStorage.removeItem("img");
                    localStorage.removeItem("mood");
                }
                renderCalendar();
            })
        }

        let num = document.createElement("div");
        num.classList.add("day-number");
        num.textContent = day;
        cell.appendChild(num);

        daysGrid.appendChild(cell);
    }
}

const realToday = new Date();
const minDate = new Date(realToday.getFullYear() - 1, realToday.getMonth(), 1);
const maxDate = new Date(realToday.getFullYear() + 1, realToday.getMonth(), 1);

prevBtn.addEventListener("click", () => {
    let newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    
    if (newDate >= minDate) {
        currentDate = newDate;
        renderCalendar();
    }
    
});

nextBtn.addEventListener("click", () => {
    let newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    
    if (newDate <= maxDate) {
        currentDate = newDate;
        renderCalendar();
    }
});

renderCalendar();

moodImg.forEach((img, index) => {
        img.addEventListener("click", () => {
            let selectedDay = plusContainer.getAttribute("currentDay");
            let selectedMonth = plusContainer.getAttribute("currentMonth");
            let selectedYear = plusContainer.getAttribute("currentYear");

            let dateKey = `mood_${selectedDay}_${selectedMonth}_${selectedYear}`;
            localStorage.setItem(dateKey, index);

            let today = new Date();
                if (Number(selectedDay) === today.getDate() && Number(selectedMonth) === today.getMonth()
                     && Number(selectedYear) === today.getFullYear()) {
                    localStorage.setItem("img", index);
                    const moodTexts = ["Отлично", "Хорошо", "Нормально", "Плохо", "Ужасно"];
                    localStorage.setItem("mood", moodTexts[index]);
                }

            plusContainer.classList.remove("active");
            renderCalendar();

        })
})

let closeBtn = document.createElement("p");
closeBtn.textContent = "X";
closeBtn.classList.add("closeBtn");
plusContainer.appendChild(closeBtn);

closeBtn.addEventListener("click", () => {
    plusContainer.classList.remove("active");
    renderCalendar();
})

searchBtn.addEventListener("click", function() {
    let query = searchArea.value.toLowerCase().trim();
    searchContainer.textContent = "";

    if (query === "") {
        searchContainer.textContent = "Введите дату (день числом и месяц словом)";
        return;
    }

    searchArea.value = "";

    let queryParts = query.split(" ");
    let searchDay = null;
    let searchMonthIndex = null;

    for (let i = 0; i < queryParts.length; i++) {
        let part = queryParts[i];

        if (!isNaN(part) && Number(part) >= 1 && Number(part) <= 31) {
            searchDay = Number(part);
        }

        for (let j = 0; j < months.length; j++) {
            let monthName = months[j].toLowerCase().slice(0, 4);

            if (part.slice(0, 4) === monthName) {
                searchMonthIndex = j;
            }
        }
    }

    if (searchDay === null || searchMonthIndex === null) {
        searchContainer.textContent = "Некорректная дата (день число и месяц слово)";
        return;
    }

    let foundAny = false;

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);

        if (key.startsWith("mood_") || key.startsWith("note_")) {
            let keyParts = key.split("_");

            let keyDay = Number(keyParts[1]);
            let keyMonth = Number(keyParts[2]);
            let keyYear = Number(keyParts[3]);

            if (keyDay === searchDay && keyMonth === searchMonthIndex) {

                let moodKey = `mood_${keyDay}_${keyMonth}_${keyYear}`;
                let noteKey = `note_${keyDay}_${keyMonth}_${keyYear}`;

                if (key.startsWith("note_") && localStorage.getItem(moodKey) !== null) {
                    continue;
                }

                foundAny = true;

                let moodIndex = localStorage.getItem(moodKey);
                let savedNote = localStorage.getItem(noteKey);

                let resultCard = document.createElement("div");
                resultCard.classList.add("search-result-card");

                let dateTitle = document.createElement("p");
                dateTitle.textContent = `${keyDay} ${months[keyMonth]} ${keyYear} год`;
                dateTitle.classList.add("search-date");
                resultCard.appendChild(dateTitle);

                if (moodIndex !== null) {
                    let moodBlock = document.createElement("div");
                    moodBlock.classList.add("search-mood-block");

                    let img = document.createElement("img");
                    img.src = moodImages[moodIndex];
                    img.classList.add("search-mood-img");

                    let moodTexts = ["Отлично", "Хорошо", "Нормально", "Плохо", "Ужасно"];

                    let moodText = document.createElement("span");
                    moodText.textContent = `${moodTexts[moodIndex]}`;

                    moodBlock.appendChild(img);
                    moodBlock.appendChild(moodText);
                    resultCard.appendChild(moodBlock);
                }

                if (savedNote !== null) {
                    let noteText = document.createElement("p");
                    noteText.textContent = `Заметка: ${savedNote}`;
                    noteText.classList.add("search-note");
                    resultCard.appendChild(noteText);
                }

                searchContainer.appendChild(resultCard);
            }
        }
    }

    if (foundAny === false) {
        let p = document.createElement("p");
        p.textContent = `Записей за ${searchDay} ${months[searchMonthIndex]} не найдено.`;
        searchContainer.appendChild(p);
    }
});

