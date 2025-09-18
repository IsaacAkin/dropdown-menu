const dropdownContainer = document.querySelector('.dropdown-containter');
const dropdown = document.querySelector('.dropdown');

const displayDropdown = () => {
    dropdown.classList.add('visible');
}

const hideDropdown = () => {
    dropdown.classList.remove('visible');
}

dropdownContainer.addEventListener('mouseover', () => {
    displayDropdown();
});

dropdownContainer.addEventListener('mouseleave', () => {
    hideDropdown();
});