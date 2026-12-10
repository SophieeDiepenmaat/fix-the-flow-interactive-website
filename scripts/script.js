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
                        pagination.textContent = "";
                        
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

                        let totalPages = Math.ceil(filteredIcons.length / iconsPerPage);
                        let startIndex = (currentPage -1) * iconsPerPage;
                        let endIndex = iconsPerPage + startIndex;
                        let pageIcons = filteredIcons.slice(startIndex, endIndex);

                        console.log(pageIcons);
                        console.log(totalPages);

                        pageIcons.forEach(function(icon) {
                            let iconId = icon.getAttribute("id");
                            let iconName = icon.querySelector("target").textContent;
                            let iconListItem = document.createElement('li');
                            let iconCard = document.createElement('a');
                            let iconImage = document.createElement('img');
                            let iconTitle = document.createElement('h3');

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

                        if (iconCount === 1) {
                            resultsCount.textContent = iconCount + " icoon gevonden";
                        } else {
                            resultsCount.textContent = iconCount + " iconen gevonden";
                        }

                        let startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
                        let endPage = Math.min(startPage + 4, totalPages);

                        let previousListItem = document.createElement('li');
                        let previousButton = document.createElement('button');

                        previousButton.textContent = "Vorige";
                        previousButton.setAttribute('type', 'button');

                        if(currentPage === 1) {
                            previousButton.disabled = true;
                        }

                        previousListItem.appendChild(previousButton);
                        pagination.appendChild(previousListItem);

                        previousButton.addEventListener('click', function() {
                            currentPage--;
                            renderIcons();
                        })

                        for(let pageNumber = startPage; pageNumber <= endPage; pageNumber++) {
                            let pageListItem = document.createElement('li');
                            let pageButton = document.createElement('button');

                            pageButton.textContent = pageNumber;
                            pageButton.setAttribute('type', 'button');

                            if(pageNumber === currentPage) {
                                pageButton.classList.add("active");
                            }
                            
                            pageButton.addEventListener('click', function() {
                                currentPage = pageNumber;
                                renderIcons();
                            })
                           
                            pageListItem.appendChild(pageButton);
                            pagination.appendChild(pageListItem);

                            
                            console.log(pageNumber);
                        }

                        let nextListItem = document.createElement('li');
                        let nextButton = document.createElement('button');

                        nextButton.textContent = "Volgende";
                        nextButton.setAttribute('type', 'button');

                        if(currentPage >= totalPages) {
                            nextButton.disabled = true;
                        }

                        nextListItem.appendChild(nextButton);
                        pagination.appendChild(nextListItem);

                        nextButton.addEventListener('click', function() {
                            currentPage++;
                            renderIcons();
                        })
                    }
            
                    renderIcons();

                    variantOptions.forEach(function(variantOption) {
                        variantOption.addEventListener('change', function() {
                            selectedVariant = variantOption.value;
                            currentPage = 1;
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
                            currentPage = 1;
                            renderIcons();
                        })
                    })

                    searchInput.addEventListener('input', function() {
                        searchTerm = searchInput.value;
                        currentPage = 1;
                        renderIcons();
                    }) 

                    sortSelect.addEventListener('change', function() {
                        selectedSort = sortSelect.value;
                        currentPage = 1;
                        renderIcons();
                        console.log(selectedSort);
                    })
                });
    });
}








