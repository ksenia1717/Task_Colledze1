import { openMenu, closeMenu } from "./burgerMenu.js";
import { openSchedule, closeSchedule} from "./schedule.js";

document.addEventListener('click', (event) =>{
    closeMenu()

    if (event.target.classList.contains("open-menu")){
        openMenu()
    }

    if (event.target.classList.contains("close-schedule")){
        closeSchedule()
    }

    if (event.target.classList.contains("open-schedule")){
        openSchedule()
    }
    




    
    
})