async function loadGalleryAutomatically() {
    const categories = ['tegninger', 'websites', 'photos'];
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';

    for (const cat of categories) {
        let i = 1;
        let stop = false;

        while (!stop && i <= 50) {
            const imgSrc = `img/${cat}/${cat}${i}.webp`;
            try {
                const exists = await checkImageExists(imgSrc);
                if (exists) {
                    renderCard(imgSrc, cat);
                    i++;
                } else { stop = true; }
            } catch (error) { stop = true; }
        }
    }
}

function checkImageExists(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

function renderCard(src, cat) {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML += `
        <article class="gallery-item" data-category="${cat}" onclick="toggleExpand(this)">
            <figure class="gallery-card">
                <img src="${src}" alt="${cat}" class="gallery-img">
            </figure>
        </article>
    `;
}

function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category.toLowerCase()) btn.classList.add('active');
    });

    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (category === 'alle' || itemCategory === category) {
            item.style.display = 'flex';
            item.style.opacity = '1';
        } else {
            item.style.display = 'none';
        }
    });
}

loadGalleryAutomatically();