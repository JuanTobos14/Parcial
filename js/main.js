import { animals } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.animal-item');
    const panel = document.getElementById('details');
    const instruction = document.querySelector('.instruction');

    items.forEach(item => {
        item.addEventListener('click', () => {
            const id = item.dataset.id;
            const data = animals[id];

            // UI: Opacidad y visualización
            items.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            instruction.style.display = 'none';
            panel.style.display = 'block';

            // Inyectar datos
            document.getElementById('name-age').textContent = `${data.name}, ${data.age}`;
            document.getElementById('species').textContent = data.species;
            document.getElementById('history-text').textContent = data.history;
            
            const careList = document.getElementById('care-list');
            careList.innerHTML = data.care.map(c => `<li>${c}</li>`).join('');

            // Reiniciar animación 
            panel.classList.remove('animate-fade');
            void panel.offsetWidth; 
            panel.classList.add('animate-fade');
        });
    });
});