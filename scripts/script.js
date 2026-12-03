let moreButton = document.querySelector('.more-menu-button');

let showMoreButton = function () {
    document.querySelector('.more-options').classList.toggle("show");
}

moreButton.addEventListener('click', showMoreButton);