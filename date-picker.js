window.addEventListener('DOMContentLoaded', function() {
    const daySelect = document.getElementById('birthDay');
    if (daySelect) {
        for (let i = 1; i <= 31; i++) {
            const option = document.createElement('option');
            option.value = String(i).padStart(2, '0');
            option.textContent = i;
            daySelect.appendChild(option);
        }
    }
    
    const yearSelect = document.getElementById('birthYear');
    if (yearSelect) {
        const currentYear = new Date().getFullYear();
        for (let i = currentYear; i >= 1950; i--) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            yearSelect.appendChild(option);
        }
    }
});