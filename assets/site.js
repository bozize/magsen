const menuBtn=document.getElementById('menuBtn');
const panel=document.getElementById('mobilePanel');
if(menuBtn&&panel){menuBtn.addEventListener('click',()=>{const open=panel.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'×':'☰';});panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{panel.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('[data-contact-form]');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry — LANDso');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nOrganisation: ${d.get('organisation')||''}\nSubject: ${d.get('subject')||''}\n\n${d.get('message')}`);window.location.href=`mailto:info@landso.org?subject=${subject}&body=${body}`;});}

// Replace text-based brand marks with the uploaded LANDso logo on every page.
document.querySelectorAll('a.brand').forEach(brand => {
  brand.classList.add('has-logo');
  brand.replaceChildren();

  const logo = document.createElement('img');
  logo.className = 'brand-logo';
  logo.src = 'assets/logo.svg';
  logo.alt = 'LANDso — Livelihoods Action Network for Development';
  logo.width = 952;
  logo.height = 719;
  brand.appendChild(logo);
});

// Use the logo as the browser favicon.
if (!document.querySelector('link[rel~="icon"]')) {
  const favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/svg+xml';
  favicon.href = 'assets/logo.svg';
  document.head.appendChild(favicon);
}

// Replace any remaining New Luglow shelter placeholder with the verified project.
const shelterPlaceholder = document.querySelector('img[src*="New-Luglow-Project-Image"]')?.closest('.project-feature');
if (shelterPlaceholder) {
  shelterPlaceholder.innerHTML = `
    <img src="assets/emergency-shelter.jpeg" alt="Emergency shelter and non-food items assistance in New Luglow">
    <div class="project-feature-body">
      <span class="tag">Humanitarian Response &amp; Emergency Assistance · 2023</span>
      <h2>Emergency Shelter and Non-Food Items (NFI) Assistance in New Luglow</h2>
      <div class="project-meta">
        <span><strong>Location</strong>New Luglow, Kismayo, Lower Juba, Jubaland, Somalia</span>
        <span><strong>Implementing Organization</strong>Livelihoods Action Network for Development (LAND)</span>
        <span><strong>Status</strong>Implemented</span>
      </div>
      <h3>Project Overview</h3>
      <p>In 2023, Livelihoods Action Network for Development (LAND) carried out an emergency shelter and Non-Food Items (NFI) assistance activity in New Luglow, Kismayo, to support vulnerable households and internally displaced families living in inadequate shelter conditions.</p>
      <p>The intervention focused on addressing immediate household needs through the provision of essential shelter materials and basic non-food items to families experiencing difficult living conditions.</p>
      <h3>Key Activities</h3>
      <ul class="duty-list">
        <li>Identification of vulnerable households requiring emergency shelter assistance.</li>
        <li>Distribution of essential non-food items (NFIs) to affected families.</li>
        <li>Provision of basic shelter materials to households with inadequate housing.</li>
        <li>Identification of priority needs among internally displaced and vulnerable communities.</li>
        <li>Community engagement to support local humanitarian response efforts.</li>
      </ul>
      <h3>Project Results</h3>
      <p>The activity supported vulnerable households in accessing essential shelter materials and basic household items. It contributed to improving living conditions, addressing immediate shelter-related needs, and strengthening support for displaced and disadvantaged families in New Luglow.</p>
    </div>`;
}

// Robust fallback: replace the shelter placeholder found by visible project text.
document.querySelectorAll('.project-feature').forEach(card => {
  if (card.textContent.includes('New Luglow Shelter Project') || card.querySelector('img[src*="New-Luglow-Project-Image"]')) {
    card.innerHTML = `
      <img src="assets/emergency-shelter.jpeg" alt="Emergency shelter and non-food items assistance in New Luglow">
      <div class="project-feature-body">
        <span class="tag">Humanitarian Response &amp; Emergency Assistance · 2023</span>
        <h2>Emergency Shelter and Non-Food Items (NFI) Assistance in New Luglow</h2>
        <div class="project-meta">
          <span><strong>Location</strong>New Luglow, Kismayo, Lower Juba, Jubaland, Somalia</span>
          <span><strong>Implementing Organization</strong>Livelihoods Action Network for Development (LAND)</span>
          <span><strong>Status</strong>Implemented</span>
        </div>
        <h3>Project Overview</h3>
        <p>In 2023, Livelihoods Action Network for Development (LAND) carried out an emergency shelter and Non-Food Items (NFI) assistance activity in New Luglow, Kismayo, to support vulnerable households and internally displaced families living in inadequate shelter conditions.</p>
        <p>The intervention focused on addressing immediate household needs through the provision of essential shelter materials and basic non-food items to families experiencing difficult living conditions.</p>
        <h3>Key Activities</h3>
        <ul class="duty-list">
          <li>Identification of vulnerable households requiring emergency shelter assistance.</li>
          <li>Distribution of essential non-food items (NFIs) to affected families.</li>
          <li>Provision of basic shelter materials to households with inadequate housing.</li>
          <li>Identification of priority needs among internally displaced and vulnerable communities.</li>
          <li>Community engagement to support local humanitarian response efforts.</li>
        </ul>
        <h3>Project Results</h3>
        <p>The activity supported vulnerable households in accessing essential shelter materials and basic household items. It contributed to improving living conditions, addressing immediate shelter-related needs, and strengthening support for displaced and disadvantaged families in New Luglow.</p>
      </div>`;
  }
});
