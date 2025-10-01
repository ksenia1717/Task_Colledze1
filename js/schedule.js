const customText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae possimus commodi non nobis exercitationem praesentium delectus quidem minima tenetur nihil fugit, esse quaerat consectetur laborum architecto, expedita similique! Itaque recusandae, dolores qui autem dolor incidunt"
const scheduleHTML = `<div class="timetable__drop-schedule">${customText}</div>`
const timetable = document.querySelector(".timetable")

//открытие расписания--------------
function openSchedule(){
event.target.insertAdjacentHTML('afterend', scheduleHTML)
event.target.classList.remove("open-schedule");
event.target.classList.add("close-schedule");
event.target.querySelector(".timetable__img").style.transform = 'rotate(180deg)'
}

//Скрытие расписания----------------
function closeSchedule(){
    
event.target.nextElementSibling.remove();
event.target.classList.remove("close-schedule")
event.target.classList.add("open-schedule")
event.target.querySelector(".timetable__img").style.transform = 'rotate(-180deg)'
}


export { openSchedule, closeSchedule};