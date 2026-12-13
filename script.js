const datosPropiedades = {
    1: {
        titulo: "Villa Moderna",
        precio: "S/.350.000",
        descripcion: "Espectacular villa de 280 m² con 4 habitaciones, 3 baños completos, cocina americana equipada, piscina privada climatizada y amplio jardín con zona de parrilla.",
        fotos: ["img/propiedad1.jpeg", "img/propiedad2.jpeg"]
    },
    2: {
        titulo: "Villa de Lujo",
        precio: "S/.750.000",
        descripcion: "Exclusiva residencia de 450 m² con 5 habitaciones en suite, 4 baños completos, cocina gourmet de diseño, piscina infinita iluminada y extensos jardines con terraza privada.",
        fotos: ["img/propiedad2.jpeg", "img/propiedad1.jpeg"]
    },
    3: {
        titulo: "Apartamento de lujo",
        precio: "S/.400.000",
        descripcion: "Exclusivo apartamento en piso alto con vista panorámica, 3 dormitorios con baño propio, terraza amplia, gimnasio en el edificio y 2 cocheras privadas.",
        fotos: ["img/propiedad3.jpeg", "img/propiedad1.jpeg"]
    },
    4: {
        titulo: "Villa Privada",
        precio: "S/.1.350.000",
        descripcion: "Mansión de diseño minimalista de 550 m² en condominio cerrado. Cuenta con 5 suites, sala de cine, piscina infinita, cava de vinos y seguridad 24/7.",
        fotos: ["img/propiedad4.jpeg", "img/propiedad2.jpeg"]
    },
    5: {
        titulo: "Villa Vista Infinita",
        precio: "S/. 920.000",
        descripcion: "Espectacular residencia de 520 m² con 5 habitaciones con vista panorámica, 5 baños completos, sala a doble altura, piscina infinita con cascada de dos niveles y zona lounge exterior rodeada de jardines.",
        fotos: ["img/propiedad5.jpeg", "img/propiedad3.jpeg"]
    },
    6: {
        titulo: "Villa Mirador del Valle",
        precio: "S/. 840.000",
        descripcion: "Amplia residencia de 480 m² con 5 habitaciones luminosas, 4 baños completos, cocina equipada, piscina infinita con cascada y jacuzzi exterior, sendero ajardinado y terrazas con vista panorámica al valle.",
        fotos: ["img/propiedad6.jpeg", "img/propiedad4.jpeg"]
    }
};

function abrirModal(id) {
    const casa = datosPropiedades[id];
    const modal = document.getElementById('modal-propiedad');
    if (!casa || !modal) return;

    document.getElementById('modal-titulo').textContent = casa.titulo;
    document.getElementById('modal-precio').textContent = casa.precio;
    document.getElementById('modal-descripcion').textContent = casa.descripcion;

    const contenedorFotos = document.getElementById('modal-fotos');
    contenedorFotos.innerHTML = '';
    casa.fotos.forEach(function(ruta) {
        const img = document.createElement('img');
        img.src = ruta;
        img.alt = casa.titulo;
        img.onerror = function() {
            this.style.display = 'none';
        };
        contenedorFotos.appendChild(img);
    });

    modal.style.display = 'flex';
}

function cerrarModal() {
    const modal = document.getElementById('modal-propiedad');
    if (modal) {
        modal.style.display = 'none';
    }
}