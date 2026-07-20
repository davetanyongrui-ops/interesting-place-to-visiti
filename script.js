document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('places-container');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Function to render cards
    const renderCards = (category = 'All') => {
        container.innerHTML = '';
        
        let filteredData = placesData;
        if (category !== 'All') {
            filteredData = placesData.filter(place => place.category === category);
        }

        filteredData.forEach((place, index) => {
            const delay = (index % 10) * 0.1; // Stagger animation
            
            const card = document.createElement('div');
            card.className = 'place-card';
            card.style.animationDelay = `${delay}s`;

            let footerHTML = '';
            if (place.type) {
                footerHTML = `
                    <div class="card-footer">
                        <span class="meal-type">${place.type}</span>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="card-header">
                    <h3 class="card-title">${place.name}</h3>
                    <span class="badge">${place.category}</span>
                </div>
                <div class="card-body">
                    <p class="card-desc">${place.activity}</p>
                </div>
                ${footerHTML}
            `;
            
            container.appendChild(card);
        });
    };

    // Initial render
    renderCards();

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            // Render filtered
            const category = btn.getAttribute('data-category');
            renderCards(category);
        });
    });
});
