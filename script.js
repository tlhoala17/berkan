(function(){
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const searchInput = document.getElementById('searchInput');
    const categories = Array.from(document.querySelectorAll('details.category'));
    const noResults = document.getElementById('noResults');

    expandAllBtn.addEventListener('click', () => {
        document.querySelectorAll('details').forEach(d => d.open = true);
    });
    collapseAllBtn.addEventListener('click', () => {
        document.querySelectorAll('details').forEach(d => d.open = false);
    });

    searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLocaleLowerCase('tr');
        let anyVisible = false;

        categories.forEach(cat => {
            const drinks = Array.from(cat.querySelectorAll('details.drink-card'));
            let catHasMatch = false;

            if (q === '') {
                drinks.forEach(dr => { dr.style.display = ''; dr.open = false; });
                cat.style.display = '';
                cat.open = false;
                return;
            }

            drinks.forEach(dr => {
                const name = dr.querySelector('.drink-name').textContent.toLocaleLowerCase('tr');
                const match = name.includes(q);
                dr.style.display = match ? '' : 'none';
                if (match) { catHasMatch = true; dr.open = true; }
            });

            cat.style.display = catHasMatch ? '' : 'none';
            cat.open = catHasMatch;
            if (catHasMatch) anyVisible = true;
        });

        noResults.style.display = (q !== '' && !anyVisible) ? 'block' : 'none';
    });
})();
