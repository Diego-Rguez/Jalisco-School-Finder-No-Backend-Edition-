function init() {
    const selectLocation = document.getElementById('input-location');
    const selectNivel = document.getElementById('input-nivel');

    for (const municipio of municipios.data) {
        const option = document.createElement('option');
        option.value = municipio;
        option.textContent = municipio;
        selectLocation.appendChild(option);
    }

    for (const nivel of niveles.data) {
        const option = document.createElement('option');
        option.value = nivel;
        option.textContent = nivel;
        selectNivel.appendChild(option);
    }
}

function search() {
    const nameInput = document.getElementById('input-name');
    const locationSelect = document.getElementById('input-location');
    const nivelSelect = document.getElementById('input-nivel');
    const searchButton = document.getElementById('search-button');
    const resultsContainer = document.getElementById('results-container');

    searchButton.addEventListener('click', function () {

        const searchText = nameInput.value.toLowerCase();
        const selectedLocation = locationSelect.value;
        const selectedNivel = nivelSelect.value;

        const filteredSchools = escuelas.data.filter(school => {
            const matchesName = school.nombre.toLowerCase().includes(searchText);
            const matchesLocation = selectedLocation === "" || school.municipio === selectedLocation;
            const matchesNivel = selectedNivel === "" || school.nivel === selectedNivel;
            return matchesName && matchesLocation && matchesNivel;
        });

        resultsContainer.innerHTML = "";
        filteredSchools.forEach(school => {
            resultsContainer.innerHTML += `
                <div class="school-card">
                    <h3>${school.nombre}</h3>
                    <p><strong>Municipio:</strong> ${school.municipio}</p>
                    <p><strong>Nivel:</strong> ${school.nivel}</p>
                    <p id="turno"><strong>Turno:</strong> ${school.turno}</p>
                </div>
            `;
        });

    });
}

init();
search();
