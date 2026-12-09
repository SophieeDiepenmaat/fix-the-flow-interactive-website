let moreButton = document.querySelector('.more-menu-button');

let showMoreButton = function () {
    document.querySelector('.more-options').classList.toggle("show");
}

moreButton.addEventListener('click', showMoreButton);


let iconsGrid = document.querySelector('.icons-grid');

let selectedVariant = "Regular";
let variantOptions = document.querySelectorAll('input[name="variant"]');

let categoryOptions = document.querySelectorAll('input[name="categorie"]');
let allCategories = document.querySelector('#alle-categorieen');
let selectedCategories = [];

let resultsCount = document.querySelector('.results-bar > p');

let searchTerm = "";
let searchInput = document.querySelector('#search-input');

let selectedSort = "name-asc";
let sortSelect = document.querySelector('#sort-select');

let currentPage = 1;
let iconsPerPage = 9;
let pagination = document.querySelector('.pagination > ul');

if(iconsGrid !== null) {
    fetch('categories.json')
        .then(function(response) {
            return response.json();
        })

        .then(function(categories) {
            fetch('Iconenset-master/Translations/nl.Icons.xlf')
                .then(function(response) {
                    return response.text();
                })
        
                .then(function(text) {
                    let parser = new DOMParser();
                    let xmlDocument = parser.parseFromString(text, 'text/xml');

                    let icons = Array.from(xmlDocument.querySelectorAll('trans-unit'));

                    let renderIcons = function() {
                        iconsGrid.textContent = "";
                        
                        let iconCount = 0;
                        let filteredIcons = [];

                        icons.sort(function(a, b) {
                            let nameA = a.querySelector("target").textContent;
                            let nameB = b.querySelector("target").textContent;

                            if(selectedSort === "name-asc") {
                                return nameA.localeCompare(nameB);
                            } else {
                                return nameB.localeCompare(nameA);
                            }
                        })

                        icons.forEach(function(icon) {
                            let iconId = icon.getAttribute("id");
                            let iconName = icon.querySelector("target").textContent;
                            
                            let iconCategories = categories[iconId];

                            if (iconId !== 'identifier') {
                                let matchesCategory = selectedCategories.some(function(category) {
                                    return iconCategories.includes(category);
                                });

                                let matchesSearch = iconName.toLowerCase().includes(searchTerm.toLowerCase());

                                if((selectedCategories.length === 0 || matchesCategory === true) && matchesSearch === true) {
                                    filteredIcons.push(icon);
                                    iconCount++;
                                } 
                            }   
                        })

                        console.log(filteredIcons);

                        let startIndex = (currentPage -1) * iconsPerPage;
                        let endIndex = iconsPerPage + startIndex;
                        let pageIcons = filteredIcons.slice(startIndex, endIndex);

                        console.log(pageIcons);

                        pageIcons.forEach(function(icon) {
                            let iconId = icon.getAttribute("id");
                            let iconName = icon.querySelector("target").textContent;
                            let iconListItem = document.createElement('li');
                            let iconCard = document.createElement('a');
                            let iconImage = document.createElement('img');
                            let iconTitle = document.createElement('h2');

                            iconCard.classList.add('icon-card');
                            iconCard.setAttribute('href', 'detailpagina.html');

                            iconImage.setAttribute('src', 'Iconenset-master/Svg/' + selectedVariant + '/' + iconId + '.svg');
                            iconImage.setAttribute('alt', '');

                            iconTitle.textContent = iconName;

                            iconCard.appendChild(iconImage);
                            iconCard.appendChild(iconTitle);
                            iconListItem.appendChild(iconCard);
                            iconsGrid.appendChild(iconListItem);
                        })

                        resultsCount.textContent = iconCount + " iconen gevonden";
                    }
            
                    renderIcons();

                    variantOptions.forEach(function(variantOption) {
                        variantOption.addEventListener('change', function() {
                            selectedVariant = variantOption.value;
                            renderIcons();
                        })
                    })

                    categoryOptions.forEach(function(categoryOption) {
                        categoryOption.addEventListener('change', function() {
                            if (categoryOption !== allCategories && categoryOption.checked === true) {
                                allCategories.checked = false;
                            } 

                            if(categoryOption === allCategories && categoryOption.checked === true){
                                categoryOptions.forEach(function(option) {
                                    if(option !== allCategories) {
                                        option.checked = false;
                                    }
                                })
                            }

                            let checkedCategories = document.querySelectorAll('input[name="categorie"]:checked');

                            if(checkedCategories.length === 0) {
                                allCategories.checked = true;
                            }

                            selectedCategories = [];

                            checkedCategories.forEach(function(checkedCategorie) {
                                if(checkedCategorie !== allCategories){
                                    selectedCategories.push(checkedCategorie.value);
                                }
                            })
                            console.log(selectedCategories);
                            renderIcons();
                        })
                    })

                    searchInput.addEventListener('input', function() {
                        searchTerm = searchInput.value;
                        renderIcons();
                    }) 

                    sortSelect.addEventListener('change', function() {
                        selectedSort = sortSelect.value;
                        renderIcons();
                        console.log(selectedSort);
                    })
                });
    });
}








