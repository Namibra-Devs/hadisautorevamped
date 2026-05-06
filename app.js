/* ============================================================
   HADI'S AUTOS — App Logic
   ============================================================ */

/* ============ CAR INVENTORY DATA ============ */
const CARS = [
  {
    id: 'rav4-2021',
    title: '2021 Toyota RAV4 XLE',
    price: '$32,400',
    year: 2021,
    mileage: '48,300 km',
    transmission: 'Automatic',
    engine: '2.5L 4-Cyl',
    fuel: 'Petrol',
    drivetrain: 'AWD',
    location: 'Toronto, ON',
    category: 'suv',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=1200&q=85',
    description: 'Compact SUV with all-wheel drive, sunroof, and full safety suite. Single owner, accident-free, dealer-serviced. Ready to ship from Toronto.'
  },
  {
    id: 'crv-2018',
    title: '2018 Honda CR-V Touring',
    price: '$28,500',
    year: 2018,
    mileage: '62,000 km',
    transmission: 'Automatic',
    engine: '1.5L Turbo',
    fuel: 'Petrol',
    drivetrain: 'AWD',
    location: 'Vancouver, BC',
    category: 'suv',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1568844293986-ca031e2c0b96?w=1200&q=85',
    description: 'Top-trim CR-V Touring — leather, navigation, panoramic roof. Excellent condition with full service history. Perfect long-term family vehicle.'
  },
  {
    id: 'civic-2022',
    title: '2022 Honda Civic Sport',
    price: '$26,800',
    year: 2022,
    mileage: '34,500 km',
    transmission: 'Automatic',
    engine: '2.0L i-VTEC',
    fuel: 'Petrol',
    drivetrain: 'FWD',
    location: 'Toronto, ON',
    category: 'sedan',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=1200&q=85',
    description: 'Low-mileage Civic Sport with sunroof, alloy wheels, and Apple CarPlay. Clean Carfax, perfect daily driver. Highly fuel-efficient.'
  },
  {
    id: 'rx-2019',
    title: '2019 Lexus RX 350',
    price: '$42,900',
    year: 2019,
    mileage: '71,200 km',
    transmission: 'Automatic',
    engine: '3.5L V6',
    fuel: 'Petrol',
    drivetrain: 'AWD',
    location: 'Vancouver, BC',
    category: 'luxury',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=85',
    description: 'Premium luxury SUV with Mark Levinson audio, ventilated leather seats, and head-up display. Pristine condition, dealer-maintained throughout.'
  },
  {
    id: 'f150-2020',
    title: '2020 Ford F-150 XLT',
    price: '$38,750',
    year: 2020,
    mileage: '58,000 km',
    transmission: 'Automatic',
    engine: '2.7L EcoBoost V6',
    fuel: 'Petrol',
    drivetrain: '4x4',
    location: 'Calgary, AB',
    category: 'truck',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1605893477799-b99e3b8b50f2?w=1200&q=85',
    description: 'Workhorse F-150 with crew cab, tow package, and bed liner. Tested off-road and on highway — built for Ghana\'s roads. Excellent resale value.'
  },
  {
    id: 'cx5-2021',
    title: '2021 Mazda CX-5 GT',
    price: '$31,200',
    year: 2021,
    mileage: '52,400 km',
    transmission: 'Automatic',
    engine: '2.5L SkyActiv',
    fuel: 'Petrol',
    drivetrain: 'AWD',
    location: 'Toronto, ON',
    category: 'suv',
    status: 'reserved',
    img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=85',
    description: 'GT trim with leather, Bose audio, and adaptive cruise. Sleek styling and refined ride quality. Premium feel at a smart price point.'
  },
  {
    id: 'camry-2020',
    title: '2020 Toyota Camry SE',
    price: '$24,500',
    year: 2020,
    mileage: '67,000 km',
    transmission: 'Automatic',
    engine: '2.5L Dynamic',
    fuel: 'Petrol',
    drivetrain: 'FWD',
    location: 'Toronto, ON',
    category: 'sedan',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=85',
    description: 'Reliable Camry SE — bulletproof reliability, sport-tuned suspension, and excellent fuel economy. The smart choice for Ghana roads.'
  },
  {
    id: 'silverado-2019',
    title: '2019 Chevy Silverado LT',
    price: '$36,400',
    year: 2019,
    mileage: '74,000 km',
    transmission: 'Automatic',
    engine: '5.3L V8',
    fuel: 'Petrol',
    drivetrain: '4x4',
    location: 'Calgary, AB',
    category: 'truck',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=85',
    description: 'Full-size pickup with V8 power, crew cab seating, and trailering package. Strong, dependable, and built to last decades.'
  },
  {
    id: 'gx-2018',
    title: '2018 Lexus GX 460',
    price: '$45,200',
    year: 2018,
    mileage: '82,500 km',
    transmission: 'Automatic',
    engine: '4.6L V8',
    fuel: 'Petrol',
    drivetrain: '4x4',
    location: 'Vancouver, BC',
    category: 'luxury',
    status: 'available',
    img: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=85',
    description: 'Body-on-frame luxury SUV — built like a fortress. Three-row seating, off-road capability, and Lexus refinement. Built for Ghana roads.'
  }
];

/* ============ CAR CARD TEMPLATE ============ */
function carCard(car) {
  const tagText = car.status === 'reserved' ? 'Reserved' : 'Available';
  const tagClass = car.status === 'reserved' ? 'sold' : '';
  return `
    <article class="car-card" data-car="${car.id}" data-cat="${car.category}">
      <div class="car-img-wrap">
        <div class="car-img" style="background-image:url('${car.img}')"></div>
        <span class="car-tag ${tagClass}">${tagText}</span>
      </div>
      <div class="car-body">
        <div class="car-title-row">
          <h3 class="car-title">${car.title}</h3>
          <span class="car-arrow">
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
          </span>
        </div>
        <div class="car-price">${car.price} <small>CAD</small></div>
        <div class="car-specs">
          <span>${car.mileage}</span>
          <span>${car.transmission}</span>
          <span>${car.drivetrain}</span>
          <span>${car.location}</span>
        </div>
      </div>
    </article>
  `;
}

/* ============ RENDER GRIDS ============ */
function renderFeatured() {
  const featured = CARS.slice(0, 3);
  document.getElementById('featuredCars').innerHTML = featured.map(carCard).join('');
}
function renderInventory(filter = 'all') {
  const list = filter === 'all' ? CARS : CARS.filter(c => c.category === filter);
  const html = list.length ? list.map(carCard).join('') : '<p style="grid-column:1/-1;color:var(--ink-dim);text-align:center;padding:60px 0;">No vehicles match this filter. Try another category or request a custom car.</p>';
  document.getElementById('allCars').innerHTML = html;
}

/* ============ ROUTING ============ */
const routes = ['home', 'inventory', 'request', 'how', 'contact'];

function navigate(route) {
  if (!routes.includes(route)) route = 'home';

  document.querySelectorAll('.route').forEach(r => r.classList.remove('active'));
  document.getElementById(`route-${route}`).classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.route === route);
  });

  // Close mobile menu
  document.getElementById('nav').classList.remove('menu-open');

  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update URL hash silently
  history.replaceState(null, '', `#${route}`);
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-route]');
  if (link) {
    e.preventDefault();
    navigate(link.dataset.route);
  }
});

// Initial route from hash
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  if (routes.includes(hash)) navigate(hash);
  else navigate('home');

  renderFeatured();
  renderInventory();
});

/* ============ CAR MODAL ============ */
const modal = document.getElementById('carModal');

function openCarModal(carId) {
  const car = CARS.find(c => c.id === carId);
  if (!car) return;

  document.getElementById('modalImg').style.backgroundImage = `url('${car.img}')`;
  document.getElementById('modalKicker').innerHTML = `<span class="line"></span> ${car.location}`;
  document.getElementById('modalTitle').textContent = car.title;
  document.getElementById('modalPrice').innerHTML = `${car.price} <small style="font-family:Inter;font-size:0.6em;color:var(--ink-faint);letter-spacing:0.1em;font-style:normal;">CAD</small>`;

  document.getElementById('modalSpecs').innerHTML = `
    <div><span>Mileage</span><span>${car.mileage}</span></div>
    <div><span>Engine</span><span>${car.engine}</span></div>
    <div><span>Transmission</span><span>${car.transmission}</span></div>
    <div><span>Fuel Type</span><span>${car.fuel}</span></div>
    <div><span>Drivetrain</span><span>${car.drivetrain}</span></div>
    <div><span>Year</span><span>${car.year}</span></div>
  `;
  document.getElementById('modalDesc').textContent = car.description;
  document.getElementById('modalReserve').onclick = () => {
    const message = encodeURIComponent(`Hi, I'd like to reserve the ${car.title} (${car.price} CAD).`);
    window.open(`https://wa.me/233000000000?text=${message}`, '_blank');
  };

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('.car-card');
  if (card) openCarModal(card.dataset.car);

  if (e.target.matches('[data-close]') || e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

/* ============ FILTERS ============ */
document.addEventListener('click', (e) => {
  if (e.target.matches('.chip')) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    renderInventory(e.target.dataset.filter);
  }
});

/* ============ SCROLL NAV ============ */
const nav = document.getElementById('nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 30);
  lastScroll = y;
}, { passive: true });

/* ============ MOBILE NAV TOGGLE ============ */
document.getElementById('navToggle').addEventListener('click', () => {
  nav.classList.toggle('menu-open');
});

/* ============ FORM HANDLING ============ */
function handleForm(formId, successId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById(successId).classList.add('show');
    setTimeout(() => {
      const message = encodeURIComponent(`Hi Hadi's Autos, I just submitted a request through your website. Please follow up at your convenience.`);
      window.open(`https://wa.me/233000000000?text=${message}`, '_blank');
    }, 600);
    form.reset();
    setTimeout(() => {
      document.getElementById(successId).classList.remove('show');
    }, 8000);
  });
}
handleForm('requestForm', 'formSuccess');
handleForm('contactForm', 'contactSuccess');

/* ============ INTERSECTION REVEAL FOR SECTIONS ============ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.why-card, .car-card, .step, .testi, .section-head, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.8s cubic-bezier(0.65,0,0.35,1), transform 0.8s cubic-bezier(0.65,0,0.35,1)';
  observer.observe(el);
});
