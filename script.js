document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburgerBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        hamburgerBtn.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  // Note: Scroll-driven video transitions and sticky header shrink effects are now handled 100% in CSS using animation-timeline.

  /* ==========================================================================
     DYNAMIC SERVICES & PRICING RENDERER
     ========================================================================== */
  if (typeof preciosServicios !== 'undefined') {
    
    // 1. Render Homepage Featured Treatments
    const featuredContainer = document.getElementById('featured-treatments-container');
    if (featuredContainer) {
      // Pick 3 representative treatments to show on home
      const itemsToShow = [
        preciosServicios.valores_masajes[0], // Relajación 60min
        preciosServicios.valores_masajes[1], // Drenaje Linfático 75min
        preciosServicios.valores_masajes[3]  // Descontracturante Deportivo
      ];
      
      featuredContainer.innerHTML = itemsToShow.map((item, index) => {
        if (!item) return '';
        return `
          <div class="card">
            <div>
              <div class="card-img-wrapper">
                <img src="${item.imagen || 'assets/salon1.webp'}" alt="${item.nombre}">
              </div>
              <h3>${item.nombre}</h3>
              <p>${item.descripcion}</p>
            </div>
            <div>
              <div class="accent-border" style="display: flex; justify-content: space-between; align-items: center;">
                <a href="servicios.html" class="label-caps" style="font-size: 0.8rem;">Detalles &rarr;</a>
                <span style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--primary); font-weight: 600;">${item.precio}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // 2. Render Services Page (servicios.html) with Dynamic Filtering
    const servicesGrid = document.getElementById('services-grid');
    const filterTabsContainer = document.getElementById('services-filter-tabs');
    
    if (servicesGrid) {
      const todosLosServicios = [
        ...preciosServicios.valores_masajes,
        ...preciosServicios.masajes_mixtos
      ];

      const renderServices = (categoriaFiltrada) => {
        const serviciosFiltrados = categoriaFiltrada === 'todos' 
          ? todosLosServicios 
          : todosLosServicios.filter(item => item.categoria === categoriaFiltrada);

        if (serviciosFiltrados.length === 0) {
          servicesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-lg) 0;">
              <p>No se encontraron tratamientos en esta categoría.</p>
            </div>
          `;
          return;
        }

        servicesGrid.innerHTML = serviciosFiltrados.map((item) => `
          <div class="card filtering" style="padding: var(--space-md);">
            <div>
              <div class="card-img-wrapper" style="aspect-ratio: 16/9;">
                <img src="${item.imagen || 'assets/salon1.webp'}" alt="${item.nombre}">
              </div>
              ${item.categoria === 'mixto' ? '<span class="label-caps" style="font-size: 0.7rem; margin-top: 4px; display: inline-block;">Técnicas Integradas</span>' : ''}
              <h3 style="margin-top: 4px;">${item.nombre}</h3>
              <p style="margin-bottom: var(--space-md);">${item.descripcion}</p>
              
              <div class="treatment-price-row">
                <h4>Sesión (${item.duracion})</h4>
                <span class="price">${item.precio}</span>
              </div>
            </div>
            <div style="margin-top: var(--space-md); text-align: center;">
              <a href="https://wa.me/56940415858?text=Hola,%20quisiera%20reservar%20una%20sesion%20de%20${encodeURIComponent(item.nombre)}%20de%20${item.duracion}" target="_blank" class="btn btn-primary" style="width: 100%;">Reservar ahora</a>
            </div>
          </div>
        `).join('');
      };

      // Set up filter tabs event listeners
      if (filterTabsContainer) {
        const tabs = filterTabsContainer.querySelectorAll('.filter-tab');
        tabs.forEach(tab => {
          tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const cat = tab.getAttribute('data-category');
            renderServices(cat);
          });
        });
      }

      // Initial render
      renderServices('todos');
    }

    // Populate Domicilios & Consulta fields in servicios.html
    const domZonas = document.getElementById('domicilio-zonas');
    const domAdic = document.getElementById('domicilio-adicional');
    if (domZonas && domAdic) {
      domZonas.textContent = preciosServicios.domicilios.zonas;
      domAdic.textContent = preciosServicios.domicilios.adicional;
    }

    const conDir = document.getElementById('consulta-direccion');
    const conRef = document.getElementById('consulta-referencia');
    if (conDir && conRef) {
      conDir.innerHTML = `${preciosServicios.consulta.direccion} &nbsp; <span style="font-weight: normal; font-size: 0.9em; color: var(--text-muted);">${preciosServicios.consulta.lugar}</span>`;
      conRef.textContent = preciosServicios.consulta.referencia;
    }

    // 3. Render Gift Cards Page (giftcard.html)
    const giftcardsContainer = document.getElementById('giftcards-container');
    if (giftcardsContainer) {
      // Create options for all individual massages
      const individualCards = preciosServicios.valores_masajes.map((item) => `
        <div class="card" style="padding: var(--space-md);">
          <div>
            <span class="label-caps">Regalo Masaje</span>
            <h3 style="margin-top: var(--space-sm);">${item.nombre}</h3>
            <p>${item.descripcion}</p>
            <div class="treatment-price-row">
              <h4>Sesión (${item.duracion})</h4>
              <span class="price">${item.precio}</span>
            </div>
          </div>
          <div style="margin-top: var(--space-md);">
            <a href="https://wa.me/56940415858?text=Hola,%20quiero%20comprar%20una%20Gift%20Card%20de%20${encodeURIComponent(item.nombre)}%20(${item.duracion})" target="_blank" class="btn btn-primary" style="width: 100%;">Comprar Regalo</a>
          </div>
        </div>
      `);

      // Create options for all mixed massages
      const mixtosCards = preciosServicios.masajes_mixtos.map((item) => `
        <div class="card" style="padding: var(--space-md);">
          <div>
            <span class="label-caps">Regalo Mixto</span>
            <h3 style="margin-top: var(--space-sm);">${item.nombre}</h3>
            <p>${item.descripcion}</p>
            <div class="treatment-price-row">
              <h4>Sesión (${item.duracion})</h4>
              <span class="price">${item.precio}</span>
            </div>
          </div>
          <div style="margin-top: var(--space-md);">
            <a href="https://wa.me/56940415858?text=Hola,%20quiero%20comprar%20una%20Gift%20Card%20de%20${encodeURIComponent(item.nombre)}%20(${item.duracion})" target="_blank" class="btn btn-primary" style="width: 100%;">Comprar Regalo</a>
          </div>
        </div>
      `);

      // Create customizable free value option
      const customCard = `
        <div class="card" style="padding: var(--space-md);">
          <div>
            <span class="label-caps">Monto Personalizado</span>
            <h3 style="margin-top: var(--space-sm);">Valor Libre</h3>
            <p>Permite que el destinatario elija con total libertad el tratamiento que prefiera o diseñe una sesión a su medida.</p>
            <div class="treatment-price-row">
              <h4>Monto flexible</h4>
              <span class="price">A tu elección</span>
            </div>
          </div>
          <div style="margin-top: var(--space-md);">
            <a href="https://wa.me/56940415858?text=Hola,%20quiero%20comprar%20una%20Gift%20Card%20con%20monto%20personalizado" target="_blank" class="btn btn-secondary" style="width: 100%;">Consultar Monto</a>
          </div>
        </div>
      `;

      giftcardsContainer.innerHTML = [...individualCards, ...mixtosCards, customCard].join('');
    }

    // 4. Render Contact Form Select Option (contacto.html)
    const serviceSelect = document.getElementById('form-service');
    if (serviceSelect) {
      preciosServicios.valores_masajes.forEach(item => {
        const opt = document.createElement('option');
        opt.value = `${item.nombre} (${item.duracion}) - ${item.precio}`;
        opt.textContent = `${item.nombre} (${item.duracion}) - ${item.precio}`;
        serviceSelect.appendChild(opt);
      });
      
      preciosServicios.masajes_mixtos.forEach(item => {
        const opt = document.createElement('option');
        opt.value = `${item.nombre} (${item.duracion}) - ${item.precio}`;
        opt.textContent = `${item.nombre} (${item.duracion}) - ${item.precio}`;
        serviceSelect.appendChild(opt);
      });
      
      const optGift = document.createElement('option');
      optGift.value = 'Gift Card / Monto Libre';
      optGift.textContent = 'Gift Card / Monto Libre';
      serviceSelect.appendChild(optGift);
    }
  }

  /* ==========================================================================
     CONTACT FORM HANDLER
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const service = document.getElementById('form-service').value;
      const email = document.getElementById('form-email').value;
      
      // Display elegant success message
      const modal = document.createElement('div');
      modal.style.position = 'fixed';
      modal.style.top = '0';
      modal.style.left = '0';
      modal.style.width = '100vw';
      modal.style.height = '100vh';
      modal.style.backgroundColor = 'rgba(43, 22, 19, 0.4)';
      modal.style.backdropFilter = 'blur(8px)';
      modal.style.webkitBackdropFilter = 'blur(8px)';
      modal.style.display = 'flex';
      modal.style.alignItems = 'center';
      modal.style.justifyContent = 'center';
      modal.style.zIndex = '1000';
      modal.style.opacity = '0';
      modal.style.transition = 'opacity 0.4s ease';

      modal.innerHTML = `
        <div style="background-color: var(--bg-color); padding: var(--space-lg); border-radius: var(--radius-lg); text-align: center; max-width: 450px; width: 90%; box-shadow: 0 10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color);">
          <span style="font-size: 3rem; color: var(--primary); display: block; margin-bottom: var(--space-sm);">✓</span>
          <h3 style="margin-bottom: var(--space-sm); font-family: var(--font-serif);">¡Gracias, ${name}!</h3>
          <p style="color: var(--text-muted); margin-bottom: var(--space-md); font-size: 0.95rem;">
            Hemos recibido tu consulta sobre <strong>${service}</strong>. Te contactaremos al correo <em>${email}</em> a la brevedad.
          </p>
          <button id="close-modal" class="btn btn-primary" style="padding: 0.8rem 2rem;">Cerrar</button>
        </div>
      `;

      document.body.appendChild(modal);
      
      // Trigger reflow for fade in transition
      setTimeout(() => {
        modal.style.opacity = '1';
      }, 10);

      document.getElementById('close-modal').addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => {
          modal.remove();
        }, 400);
      });

      contactForm.reset();
    });
  }

  /* ==========================================================================
     INTERACTIVE GIFT CARD LIVE PREVIEWER
     ========================================================================== */
  const gcToInput = document.getElementById('gc-to');
  const gcFromInput = document.getElementById('gc-from');
  const gcMsgInput = document.getElementById('gc-message');
  const gcServiceSelect = document.getElementById('gc-service-select');
  const gcSendBtn = document.getElementById('gc-send-btn');

  const previewTo = document.getElementById('preview-to');
  const previewFrom = document.getElementById('preview-from');
  const previewMsg = document.getElementById('preview-msg');
  const previewService = document.getElementById('preview-service');

  if (gcToInput && gcFromInput && gcMsgInput && gcServiceSelect && gcSendBtn) {
    const updatePreviewAndBtn = () => {
      const toVal = gcToInput.value.trim() || 'María José';
      const fromVal = gcFromInput.value.trim() || 'Camila del Rosario';
      const msgVal = gcMsgInput.value.trim() || 'Que disfrutes este momento sagrado de desconexión y calma. Te quiero mucho.';
      const serviceVal = gcServiceSelect.value;

      // Update text fields
      if (previewTo) previewTo.textContent = toVal;
      if (previewFrom) previewFrom.textContent = fromVal;
      if (previewMsg) previewMsg.textContent = msgVal.length > 0 ? `"${msgVal}"` : '';
      if (previewService) previewService.textContent = serviceVal.split(' - ')[0]; // Show only massage name, not price

      // Update WhatsApp URL
      const phone = "56940415858";
      const wppText = `Hola, me gustaría comprar una Gift Card Personalizada:\n\n` +
                      `• Para: ${toVal}\n` +
                      `• De parte de: ${fromVal}\n` +
                      `• Tratamiento: ${serviceVal}\n` +
                      `• Mensaje: "${msgVal}"`;
      
      gcSendBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(wppText)}`;
    };

    // Add event listeners for real-time updates
    gcToInput.addEventListener('input', updatePreviewAndBtn);
    gcFromInput.addEventListener('input', updatePreviewAndBtn);
    gcMsgInput.addEventListener('input', updatePreviewAndBtn);
    gcServiceSelect.addEventListener('change', updatePreviewAndBtn);

    // Initial run
    updatePreviewAndBtn();
  }

  /* ==========================================================================
     SCROLL ANIMATION FALLBACK FOR SAFARI / IOS
     ========================================================================== */
  if (typeof CSS === 'undefined' || !CSS.supports || !CSS.supports('animation-timeline', 'scroll()')) {
    const headerEl = document.getElementById('main-header');
    const heroVideo = document.getElementById('hero-video');
    const heroTextBlock = document.getElementById('hero-text-block');
    
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const vh = window.innerHeight;

          // Header scroll state
          if (headerEl) {
            if (scrollY > 50) {
              headerEl.classList.add('header-shrunk');
            } else {
              headerEl.classList.remove('header-shrunk');
            }
          }

          // Hero parallax scroll effects
          if (heroVideo) {
            const ratio = Math.min(scrollY / vh, 1);
            heroVideo.style.transform = `scale(${1 + ratio * 0.12}) translateY(${ratio * 100}px)`;
            heroVideo.style.opacity = `${1 - ratio * 0.75}`;
          }

          if (heroTextBlock) {
            const ratio70 = Math.min(scrollY / (vh * 0.7), 1);
            heroTextBlock.style.opacity = `${1 - ratio70}`;
            heroTextBlock.style.transform = `translateY(${-ratio70 * 80}px)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
});
