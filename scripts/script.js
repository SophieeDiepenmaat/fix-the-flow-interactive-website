let moreButton = document.querySelector('.more-menu-button');

let showMoreButton = function () {
    document.querySelector('.more-options').classList.toggle("show");
}

moreButton.addEventListener('click', showMoreButton);


let iconsGrid = document.querySelector('.icons-grid');

fetch('Iconenset-master/Translations/nl.Icons.xlf')
    .then(function(response) {
        return response.text();
    })
    
    .then(function(text) {
        let parser = new DOMParser();
        let xmlDocument = parser.parseFromString(text, 'text/xml');

        let icons = xmlDocument.querySelectorAll('trans-unit');
        
        icons.forEach(function(icon) {
            let iconId = icon.getAttribute("id");
            let iconName = icon.querySelector("target").textContent;

            if (iconId !== 'identifier') {
                let iconCard = document.createElement('a');
                let iconImage = document.createElement('img');
                let iconTitle = document.createElement('h2');

                iconCard.classList.add('icon-card');
                iconCard.setAttribute('href', 'detailpagina.html');

                iconImage.setAttribute('src', 'Iconenset-master/Svg/Regular/' + iconId + '.svg');
                iconImage.setAttribute('alt', '');

                iconTitle.textContent = iconName;

                iconCard.appendChild(iconImage);
                iconCard.appendChild(iconTitle);

                iconsGrid.appendChild(iconCard);
            }
        })
    });



