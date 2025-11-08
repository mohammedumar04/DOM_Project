 function openFeatures(){
    let allElems = document.querySelectorAll(".elem");
    let fEp = document.querySelectorAll(".fullElem");
    let backBtn = document.querySelectorAll(".fullElem .back");

    allElems.forEach((e)=>{
        e.addEventListener('click',()=>{
            fEp[e.id].style.display = 'block';
        })
    })

    backBtn.forEach((b)=>{
        b.addEventListener('click',()=>{
            fEp[b.id].style.display = 'none';
            // console.log(b.id);
            
        })
    })
}

openFeatures();

function todoList(){
    var currentTask = []

    if(localStorage.getItem('currentTask')){
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }else{
    console.log('Task list is Empty');
    }

    function renderTask(){
        let allTask = document.querySelector('.allTask');

        let sum = "";

        currentTask.forEach((elem,idx)=>{
            sum += `<div class="task">
                        <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
                        <button id=${idx}>Mark as Completed </button>
                    </div>`

        allTask.innerHTML = sum;   
        localStorage.setItem('currentTask',JSON.stringify(currentTask));

        let markCompletedBtn = document.querySelectorAll('.task button')
        markCompletedBtn.forEach((btn)=>{
            btn.addEventListener('click',()=>{
                currentTask.splice(btn.id,1);
                renderTask();      
            })
        })
       

        
    })

}
    

renderTask();

let form = document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input');
let taskDetailsInput = document.querySelector('.addTask form textarea');
let taskCheckbox = document.querySelector('.addTask form #task-checkbox');

form.addEventListener('submit',(e)=>{
    e.preventDefault(); 
    
    currentTask.push(
        {
            task:taskInput.value,details:taskDetailsInput.value,imp:taskCheckbox.checked

        }
        
    )
    renderTask();

    taskCheckbox.checked = false
    taskInput.value = ''
    taskDetailsInput.value = ''
    
})
}

todoList(); 


function dayPlanner(){
    let hours = Array.from({length:20},(_,idx)=>{
    return `${4+idx}:00 - ${5+idx}:00`
})

let dayPlanner = document.querySelector('.day-planner')
let dayPlanData = JSON.parse(localStorage.getItem('dayPlanData'))||{};

let wholeDaySum = ''

hours.forEach((elem,idx)=>{
    var savedData = dayPlanData[idx] || '';
    wholeDaySum += `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${savedData}>
                </div>`
})

dayPlanner.innerHTML = wholeDaySum;

let dayPlannerInputs = document.querySelectorAll('.day-planner-time input');

dayPlannerInputs.forEach((elem)=>{
    elem.addEventListener('input',()=>{
        dayPlanData[elem.id] = elem.value
        localStorage.setItem('dayPlanData',JSON.stringify(dayPlanData))
    })
})
}

dayPlanner();

function motivationPage(){
    let quote = document.querySelector('#mainQuote');
    let author = document.querySelector('#author');

    async function fetchQuote(){
        let response = await fetch('https://quotes.domiadi.com/api');
        let data = await response.json();

        // console.log(data.quote);
        quote.innerHTML = data.quote;
        author.innerHTML = '- '+data.from;
    }

    fetchQuote();

}

motivationPage();

function pomodoroTimer(){
    let totalSeconds = 2*60;
    let timeInterval = null;
    let isWorkSession = true;
    let timer = document.querySelector('.pomo-timer h1');
    let startBtn = document.querySelector('.pomo-timer .start-timer');
    let pauseBtn = document.querySelector('.pomo-timer .pause-timer');
    let resetBtn = document.querySelector('.pomo-timer .reset-timer');
    let session = document.querySelector('#sessionCard');
    let sessionText = document.querySelector('#sessionText');

    function updateTimer(){
        let minutes = Math.floor(totalSeconds/60);
        let seconds = totalSeconds%60;
    
        timer.innerHTML = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
    }

    updateTimer();

    function startTimer(){
        clearInterval(timeInterval); 
        if(isWorkSession){
            totalSeconds = 2*60;
            timeInterval = setInterval(() => {
            if(totalSeconds > 0){
                totalSeconds--;
                updateTimer();
            }else{
                clearInterval(timeInterval);
                isWorkSession = false;
                timer.innerHTML = '01:00';
                session.style.backgroundColor = 'var(--blue)';
                sessionText.innerHTML = 'Break Time';
            }
        },1000);
        }else{
            totalSeconds = 1*60;
            timeInterval = setInterval(() => {
                if(totalSeconds > 0){
                    totalSeconds--;
                    updateTimer();
                }else{
                    clearInterval(timeInterval);
                    isWorkSession = true;
                    timer.innerHTML = '02:00';
                    session.style.backgroundColor = 'var(--green)';
                    sessionText.innerHTML = 'Working Time';
            }
        },1000);
        }
    }

    function pauseTimer(){
        clearInterval(timeInterval);
    }

    function resetTimer(){
        clearInterval(timeInterval);
        totalSeconds = 2*60;
        updateTimer();
    }

    startBtn.addEventListener('click',startTimer);
    pauseBtn.addEventListener('click',pauseTimer);
    resetBtn.addEventListener('click',resetTimer);
}

pomodoroTimer();


function weatherFunctionality(){
    let temp = document.querySelector('#temp');
let prec = document.querySelector('#prec');
let humid = document.querySelector('#humid');
let windSpeed = document.querySelector('#windSpeed');
let details = document.querySelector('#details');
let dayAndTime = document.querySelector('#dayAndTime');
let cityName = document.querySelector('#cityName');
let dayName = document.querySelector('#dateAndYear');


let key = '01706a39aa914e1a9d875925253108';
let city = 'Uravakonda';

function dT(){
    const dayOfWeek = ['Sunday','Monday','Tuesday','Thrusday','Friday','Saturday'];
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let date = new Date();
    let day = dayOfWeek[date.getDay()];
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let month = monthNames[date.getMonth()];
    let d = date.getDate();
    let year = date.getFullYear();
    // console.log(date.getDate());
    
    
    if(hours>12){
        dayAndTime.innerHTML = `${day}, ${String(Math.floor(hours%2)).padStart(2,'0')}:${String(minutes).padStart(2,'0')} PM`;
    }else{
        dayAndTime.innerHTML = `${day}, ${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')} AM`;
    }

    dayName.innerHTML = `${d}  ${month}  ${year}`;
}

dT();



async function fecthWeather(){
    let response = await fetch(` http://api.weatherapi.com/v1/current.json?key=${key}&q=${city}`);
    let data = await response.json();
    // console.log(data);
    temp.innerHTML = data.current.temp_c+'°C';
    prec.innerHTML = 'Precipitation: '+data.current.precip_in+'%';
    windSpeed.innerHTML = 'Wind Speed: '+data.current.wind_kph+'kmp';
    humid.innerHTML = 'Humidity: '+data.current.humidity;
    details.innerHTML = data.current.condition.text;
    cityName.innerHTML = data.location.name+', '+'('+data.location.region+')';   
}

fecthWeather();

setInterval(()=>{
    dT();
},1000)
}

weatherFunctionality();

function themeChanger(){
    let theme = document.querySelector('#theme-changer');
let root = document.documentElement;

let flag = 0;

theme.addEventListener('click',()=>{
    if(flag == 0){
        root.style.setProperty('--sec','#f4b0e0ff');
        root.style.setProperty('--tri1','#83115bff');
        root.style.setProperty('--inclr','rgba(0, 0, 0, 0.2)');
        root.style.setProperty('--bor','rgba(228, 177, 240, 0.1)');
        flag = 1;
    }else if(flag == 1){
        root.style.setProperty('--sec','#1c1c1c');
        root.style.setProperty('--tri1','#30baffcc');
        root.style.setProperty('--inclr','rgba(48, 186, 255, 0.1)');
        root.style.setProperty('--bor','rgba(225, 225, 255, 0.08)');
        flag = 2;
    }else{
        root.style.setProperty('--sec','#433878');
        root.style.setProperty('--tri1','#E4B1F0');
        root.style.setProperty('--inclr','rgba(228, 177, 240, 0.1)');
        root.style.setProperty('--bor','rgba(0, 0, 0, 0.2)');
        flag = 0;
    }
})
}

themeChanger();