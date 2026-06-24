document.addEventListener('DOMContentLoaded', () => {
  // Inject section content from JS files
  const sectionMap = {
    'sec-0': window.SEC0,
    'sec-1': window.SEC1,
    'sec-2': window.SEC2,
    'sec-3': window.SEC3,
    'sec-4': window.SEC4,
    'sec-5': window.SEC5,
    'sec-6': window.SEC6,
    'sec-7': window.SEC7,
    'sec-8': window.SEC8,
  };

  for (const [id, html] of Object.entries(sectionMap)) {
    const el = document.getElementById(id);
    if (el && html) el.innerHTML = html;
  }

  const navLinks = document.querySelectorAll('.nav-item a');
  const sections = document.querySelectorAll('.section');
  const topTitle = document.getElementById('top-title');
  const topBadge = document.getElementById('top-badge');
  const sidebar = document.querySelector('.sidebar');
  const menuToggle = document.querySelector('.menu-toggle');

  const titles = {
    'sec-0': 'Tổng Quan Chương Trình',
    'sec-1': 'Part 1 — Nền Tảng Marketing',
    'sec-2': 'Part 2 — Các Framework Marketing',
    'sec-3': 'Part 3 — Phân Loại Marketing',
    'sec-4': 'Part 4 — GTM & Marketing Plan',
    'sec-5': 'Part 5 — Đo Lường & Xử Lý',
    'sec-6': 'Part 6 — Áp Dụng Cho SeaZen',
    'sec-7': 'Xác Minh Nguồn Gốc',
    'sec-8': 'Part 7 — Frameworks Hiện Đại'
  };

  const badges = {
    'sec-0': 'Overview',
    'sec-1': 'Foundation',
    'sec-2': 'Frameworks',
    'sec-3': 'Classification',
    'sec-4': 'Strategy',
    'sec-5': 'Analytics',
    'sec-6': 'Action Plan',
    'sec-7': 'Verified Sources',
    'sec-8': 'Modern Frameworks'
  };

  function showSection(id) {
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('active');
      topTitle.textContent = titles[id] || '';
      topBadge.textContent = badges[id] || '';
    }
    const activeLink = document.querySelector(`[data-section="${id}"]`);
    if (activeLink) activeLink.classList.add('active');
    if (sidebar.classList.contains('open')) sidebar.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  showSection('sec-0');
});
