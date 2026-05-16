document.addEventListener('DOMContentLoaded', () => {
    const scheduleTimeline = document.getElementById('scheduleTimeline');
    const categorySearch = document.getElementById('categorySearch');

    async function fetchSchedule(category = '') {
        try {
            const response = await fetch(`/api/schedule?category=${encodeURIComponent(category)}`);
            const data = await response.json();
            renderSchedule(data);
        } catch (error) {
            console.error('Error fetching schedule:', error);
            scheduleTimeline.innerHTML = '<div class="loading">Error loading schedule. Please try again later.</div>';
        }
    }

    function renderSchedule(items) {
        if (items.length === 0) {
            scheduleTimeline.innerHTML = '<div class="loading">No talks found matching that category.</div>';
            return;
        }

        scheduleTimeline.innerHTML = items.map(item => {
            if (item.type === 'break') {
                return `
                    <div class="item break">
                        <div class="time">${item.startTime} - ${item.endTime}</div>
                        <h2 class="title">${item.title}</h2>
                        <p class="description">${item.description}</p>
                    </div>
                `;
            }

            return `
                <div class="item talk">
                    <div class="item-header">
                        <h2 class="title">${item.title}</h2>
                        <div class="time">${item.startTime} - ${item.endTime}</div>
                    </div>
                    <div class="speakers">Presented by: ${item.speakers.join(', ')}</div>
                    <p class="description">${item.description}</p>
                    <div class="categories">
                        ${item.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    // Live search listener
    let debounceTimer;
    categorySearch.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value;
        debounceTimer = setTimeout(() => {
            fetchSchedule(query);
        }, 300); // 300ms debounce
    });

    // Initial fetch
    fetchSchedule();
});
