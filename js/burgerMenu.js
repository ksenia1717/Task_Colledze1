
const btnBurger = document.querySelector("#burger")
const btnCross = document.querySelector("#cross")
const menuBox = document.querySelector(".menu-box")

// btnBurger.addEventListener('click', openMenu);
// btnCross.addEventListener('click', closeMenu);

function openMenu(){
    btnBurger.classList.add("none")
    menuBox.classList.add("show-menu")
}

function closeMenu() {
    btnBurger.classList.remove("none")
    menuBox.classList.remove("show-menu")
}

export {openMenu, closeMenu};


// btnBurger.addEventListener('click', function(event){
//     event.classList.add("none")
//     console.log('box')
// })

// function ShowBurgerMenu(){
//     btnBurger.classList.add("none")
//     console.log('box')
// }

// export {sayBurger, sayMenu};