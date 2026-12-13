// Navigation mega-menu (Figma component "Navigation", node 860:19358)
(function navMenu() {
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;
  const panel = nav.querySelector('[data-nav-panel]');
  const triggers = nav.querySelectorAll('[data-panel]');

  // ---------- Content ----------
  const tools = ['So Sánh Cấu Hình Máy', 'Mở Ví Trả Sau Paylater Cùng Thế Giới Di Dộng', 'Lịch Sử Tìm Kiếm/Mua hàng'];
  const quickFind = ['Dòng máy nổi bật', 'Dòng máy bán chạy', 'Dòng máy đang giảm giá', 'Dòng máy thế hệ mới'];

  // search: 'product' = "Tìm theo tên sản phẩm..." bar; filter: shows "Tìm theo bộ lọc"; wide: 100px side padding
  const PANELS = {
    search: {
      gap: 120,
      search: 'global',
      columns: [
        ['Ưu đãi đặc biệt', ['Cuối tuần khuyến mãi khủng', 'Iphone 17 Series', 'Loa, tai nghe Sony', 'Mua ngay Galaxy Fold 8 - Flip 8']],
        ['Sự khiện đang diễn ra', ['6/8 Ngày DMX lên sàn', 'Back To “Phụ Kiện” Cool', 'Triệu lời cảm ơn', 'Back To School - Laptop Tựu Trường']],
        ['Công cụ', ['So sánh cấu hình máy', 'Mở ví trả sau Paylater cùng Thế Giới Di Dộng', 'Lịch sử tìm kiếm/mua hàng']],
      ],
    },
    mobile: {
      search: 'product', filter: 'mobile',
      columns: [
        ['Mua Điện Thoại', ['Xem tất cả Điện Thoại', 'Iphone 17 Series', 'Samsung Thế Hệ Mới', 'OPPO', 'Xiaomi', 'Vivo', 'HONOR', 'Realme', 'Phụ Kiện Điện Thoại']],
        ['Tìm Nhanh', quickFind],
        ['Công Cụ', [...tools, 'Thông Tin Ngành Hàng Phụ Kiện']],
      ],
    },
    laptop: {
      search: 'product', filter: true,
      columns: [
        ['Mua Laptop', ['Xem Tất Cả Laptop', 'Asus Vivobook Series', 'Mabook Air Series', 'Laptop AI đang Hot', 'Laptop Gaming', 'Phụ Kiện Laptop']],
        ['Tìm Nhanh', quickFind],
        ['Công Cụ', [...tools, 'Thông Tin Ngành Hàng Laptop']],
      ],
    },
    accessories: {
      search: 'product', filter: true, wide: true,
      columns: [
        ['Mua Phụ Kiện', ['Xem Tất Cả Phụ Kiện', 'Phụ Kiện Điện Thoại', 'Phụ Kiện Laptop, PC', 'Thiết Bị Nghe Nhìn, Lưu Trữ, Thu Âm', 'Camera', 'Máy Ảnh & Thiết Bị Quay Chụp', 'Phụ Kiện Công Nghệ & Đời Sống', 'Phụ Kiện Gaming']],
        ['Tìm Nhanh', ['Sạc dự phòng', 'Ốp lưng điện thoại', 'Tai nghe bluetooth', 'Giá đỡ điện thoại/Laptop', 'Loa', 'Chuột', 'Bàn phím', 'Arm màn hình', 'Miếng lót chuột', 'Kính cường lực']],
        ['Phụ Kiện Hot', ['Quạt cầm tay mini', 'Túi đựng Airport', 'Ống kính điện thoại', 'Camera Giám Sát', 'Kính Thông Minh', 'Ổ Cứng', 'Thẻ Nhớ', 'USB', 'Máy Chiếu', 'Webcam']],
        ['Công Cụ', [...tools, 'Thông Tin Ngành Hàng Phụ Kiện']],
      ],
    },
    watch: {
      search: 'product', filter: true, wide: true,
      columns: [
        ['Mua Đồng Hồ / Smart Watch', ['Xem Tất Cả Đồng Hồ', 'Xem Tất Cả Smart Watch', 'Smart Watch Nổi Bật', 'Apple Watch 11 Series', 'Redmi Watch 6 Lite & Watch 6 Active', 'Galaxy Watch 9', 'Watch Ultra 2', 'Phụ Kiện Đồng Hồ / Smart Watch']],
        ['Tìm Nhanh Smart Watch', ['Smart Watch “Deal Sốc”', 'Smart Watch “Sản Phẩm Mới”', 'Smart Watch Thời Trang Sành Điệu', 'Smart Watch Đa Tiện Ích', 'Smart Watch Thể Thao Chuyên Nghiệp', 'Smart Watch Định Vị Trẻ Em', 'Dây Đồng Hồ Smart Watch']],
        ['Tìm Nhanh Đồng Hồ', ['Đồng Hồ “Flash Sale”', 'Đồng Hồ “Hàng Mới Về”', 'Đồng Hồ Nam', 'Đồng Hồ Nữ', 'Đồng Hồ Nữ Trẻ Em', 'Đồng Hồ “Chỉ Bán Online”', 'Dây Đồng Hồ']],
        ['Công Cụ', tools],
      ],
    },
    tablet: {
      search: 'product', filter: true, wide: true,
      columns: [
        ['Mua Tablet', ['Xem Tất Cả Máy Tính Bảng', 'Máy Đọc Sách', 'iPad A16 Series', 'Back To School Dành Cho iPad', 'Phụ Kiện Tablet']],
        ['Tìm Nhanh', ['Tablet Nổi Bật', 'Tablet Bán Chạy', 'Tablet Đang Giảm Giá', 'Tablet Thế Hệ Mới']],
        ['Công Cụ', [...tools, 'Thông Tin Ngành Hàng Tablet']],
      ],
    },
    screen: {
      search: 'product', filter: true,
      columns: [
        ['Mua Màn Hình & Máy In', ['Xem Tất Cả Màn Hình', 'Xem Tất Cả Máy In', 'Sự Kiện Đang Diễn Ra', 'Máy Tính Bàn', 'Máy Chơi Game', 'Phụ Kiện PC']],
        ['Tìm Nhanh', ['Màn Hình & Máy In “Nổi Bật”', 'Màn Hình & Máy In “Bán Chạy”', 'Màn Hình & Máy In “Đang Giảm Giá”', 'Màn Hình & Máy In “Mới”']],
        ['Công Cụ', tools],
      ],
    },
    service: {
      columns: [
        ['Dịch vụ Tiện Ích', ['Thanh Toán Hóa Đơn', 'Bảo Hành - Bảo Hiểm', 'Tiện Ích Viễn Thông', 'Tiện Ích Khác']],
        ['Tìm Nhanh Thanh Toán Hóa Đơn', ['Đóng Tiền Trả Góp', 'Đóng Tiền Điện', 'Đóng Tiền Nước', 'Đóng Tiền NET FPT', 'Đóng Tiền NET, Cap..', 'Thu Vé Tàu, Xe, Máy Bay']],
        ['Tìm Nhanh Bảo Hành - Bảo Hiểm', ['Bảo Hiểm Xe Máy - Ôto', 'Đóng BHYT - BHXH', 'Vay Tiền Cake', 'Vay Tiền CATHAY', 'Vay Tiền CREDIVO', 'Vay Tiền Evomoney', 'Bảo Hành Rơi Vỡ', 'Bảo Hành Mở Rộng', 'Bảo Hành 1 đổi 1']],
      ],
    },
    support: {
      columns: [
        ['Tổng Đài Hỗ Trợ', [
          { label: 'Gọi Mua', phone: '1900 232 460', hours: '(8:00 - 21:30)' },
          { label: 'Khiếu Nại', phone: '1800.1062', hours: '(8:00 - 21:30)' },
          { label: 'Bảo Hành', phone: '1900 232 464', hours: '(8:00 - 21:00)' },
        ]],
        ['Thu Cũ - Đổi Mới', ['Tìm Máy Cũ Giá Tốt', 'Thu Máy Cũ - Đổi Máy Mới']],
        ['Dịch Vụ Hỗ Trợ', ['Sim, Thẻ Cào', 'eSim, Du Lịch']],
      ],
    },
  };

  const MOBILE_FILTER = {
    brands: [
      // [name, width, img w%, h%, left%, top%]  (Figma image crops)
      ['apple', 57, 114.7, 100, -6.68, -0.41],
      ['samsung', 57, 173.33, 170.63, -37.14, -34.9],
      ['oppo', 56, 106.78, 186.87, -3.32, -39.08],
      ['realme', 57, 100.31, 44.62, -0.31, 26.9],
      ['xiaomi', 57, 62.74, 109.8, 18.82, -4.24],
      ['vivo', 57, 108.44, 106.74, -4.76, -3.8],
      ['honor', 57, 102.12, 100.53, -1.32, -0.53],
      ['motorola', 57, 128.57, 150, -14.29, -25],
      ['nubia', 57, 133.68, 233.94, -16.54, -67.61],
      ['nokia', 57, 108.34, 189.6, -3.75, -44.8],
      ['tecno', 57, 100.46, 66.55, -0.46, 16.13],
      ['masstel', 57, 112.92, 45.07, 0.41, 26.72],
      ['mobell', 57, 124.92, 83.03, -13.18, 8.77],
    ],
    prices: ['< 2 triệu', '2 - 4 triệu', '4-7 triệu', '7-13 triệu', '13-20 triệu', '> 20 triệu'],
    priceMax: 66000000,
    features: [
      ['Nhu cầu', ['Game/Cấu hình', 'Pin trâu', 'Chụp ảnh/quay phim', 'Livestream', 'Mỏng nhẹ']],
      ['Tính năng', ['công nghệ AI', 'Hỗ trợ 5G', 'Kháng nước, bụi', 'bảo mật face ID 3D', 'Công nghệ NFC']],
      ['Chế độ sặc & pin', ['Sạc nhanh ≥20W', 'Sạc nhanh ≥60W', 'Sạc không dây']],
    ],
    config: [
      ['RAM', ['3GB', '4GB', '6GB', '8GB', '12GB', '16GB']],
      ['Độ phân giải', ['QQVGA', 'QVGA', 'HD+', 'Full HD+', '1.5K', '1.5K+', '2K+', 'QXGA+', 'Retina (IOS)']],
      ['Tần số quét', ['60Hz', '90Hz', '120Hz', '144Hz', '165Hz']],
      ['Dung lượng lưu trữ', ['64GB', '128GB', '256GB', '512GB', '1TB']],
    ],
  };

  // ---------- Rendering ----------
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const item = (it) => typeof it === 'string'
    ? `<li><a href="#">${esc(it)}</a></li>`
    : `<li>${esc(it.label)}: <a class="mega__phone" href="tel:${it.phone.replace(/\D/g, '')}">${esc(it.phone)}</a> ${esc(it.hours)}</li>`;

  const column = ([title, items]) => `
    <div class="mega__col">
      <p class="mega__title">${esc(title)}</p>
      <ul class="mega__links">${items.map(item).join('')}</ul>
    </div>`;

  const searchBar = (placeholder) => `
    <form class="mega__search" role="search" data-search>
      <img class="mega__search-icon" src="assets/search.svg" alt="" />
      <input type="search" name="q" placeholder="${placeholder}" aria-label="${placeholder}" autocomplete="off" />
      <button class="mega__clear" type="button" data-search-clear aria-label="Xoá nội dung tìm kiếm"><img src="assets/nav/close.svg" alt="" /></button>
    </form>`;

  const chips = (list, cls = '') => list.map((t) => `<button type="button" class="chip ${cls}" aria-pressed="false">${esc(t)}</button>`).join('');

  const rows = (list) => list.map(([label, values]) => `
    <div class="filter__row"><span class="filter__label">${esc(label)}</span><div class="filter__chips">${chips(values)}</div></div>`).join('');

  const fmtPrice = (n) => `${Math.round(n).toString().padStart(7, '0').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`;

  function mobileFilter() {
    const f = MOBILE_FILTER;
    return `
      <div class="filter" id="mega-filter" hidden>
        <section class="filter__group">
          <p class="mega__title">Chọn hãng</p>
          <div class="filter__brands">${f.brands.map(([name, w, iw, ih, il, it]) => `
            <button type="button" class="filter-brand" aria-pressed="false" aria-label="${name}" style="width:${w}px">
              <span class="filter-brand__img"><img src="assets/nav/logo-${name}.png" alt="" style="width:${iw}%;height:${ih}%;left:${il}%;top:${it}%" /></span>
            </button>`).join('')}
          </div>
        </section>
        <section class="filter__group">
          <p class="mega__title">Chọn giá</p>
          <div class="filter__chips">${chips(f.prices, 'chip--price')}</div>
          <div class="filter__range">
            <span class="filter__custom"><img class="icon-24" src="assets/nav/setting-5.svg" alt="" />Hoặc chọn mức giá phù hợp với bạn</span>
            <span class="chip chip--price chip--static" data-price-min>${fmtPrice(0)}</span>
            <div class="range" data-range style="--min:0%;--max:100%">
              <input type="range" min="0" max="${f.priceMax}" step="500000" value="0" aria-label="Giá thấp nhất" data-range-min />
              <input type="range" min="0" max="${f.priceMax}" step="500000" value="${f.priceMax}" aria-label="Giá cao nhất" data-range-max />
            </div>
            <span class="chip chip--price chip--static" data-price-max>${fmtPrice(f.priceMax)}</span>
          </div>
        </section>
        <section class="filter__group">
          <p class="mega__title">Tính năng/nhu cầu</p>
          <div class="filter__rows">${rows(f.features)}</div>
        </section>
        <section class="filter__group">
          <p class="mega__title">Cấu hình máy</p>
          <div class="filter__rows">${rows(f.config)}</div>
        </section>
      </div>`;
  }

  function render(key) {
    const p = PANELS[key];
    let html = `<div class="mega__cols" style="gap:${p.gap || 70}px">${p.columns.map(column).join('')}</div>`;
    if (p.search === 'global') {
      html += `<div class="mega__search-block">${searchBar('Bạn tìm gì?...')}
        <p class="mega__recent"><span>Tìm kiếm gần đây:</span><a href="#">Iphone 17 Promax</a><a href="#">Iphone 17 Promax</a></p></div>`;
    } else if (p.search === 'product') {
      html += searchBar('Tìm theo tên sản phẩm...');
    }
    if (p.filter) {
      html += `<button type="button" class="mega__filter" aria-expanded="false" ${p.filter === 'mobile' ? 'aria-controls="mega-filter" data-filter-toggle' : ''}>
        <img class="mega__filter-icon" src="assets/nav/filter.svg" alt="" /><img class="mega__filter-icon mega__filter-icon--active" src="assets/nav/filter-active.svg" alt="" />Tìm theo bộ lọc</button>`;
      if (p.filter === 'mobile') html += mobileFilter();
    }
    panel.innerHTML = `<div class="mega${p.wide ? ' mega--wide' : ''}">${html}</div>`;
  }

  // ---------- Behaviour ----------
  let current = null;
  let closeTimer;

  function open(key) {
    clearTimeout(closeTimer);
    if (current === key) return;
    current = key;
    render(key);
    panel.hidden = false;
    nav.classList.add('is-open');
    triggers.forEach((t) => {
      const on = t.dataset.panel === key;
      t.setAttribute('aria-expanded', on);
      t.classList.toggle('is-active', on);
    });
  }

  function close() {
    current = null;
    panel.hidden = true;
    panel.innerHTML = '';
    nav.classList.remove('is-open');
    triggers.forEach((t) => { t.setAttribute('aria-expanded', 'false'); t.classList.remove('is-active'); });
  }

  triggers.forEach((t) => {
    const key = t.dataset.panel;
    // Search opens on click (Figma: HoverSearch → click → Search); categories open on hover
    if (key === 'search') {
      t.addEventListener('click', () => {
        if (current === 'search') return close();
        open('search');
        panel.querySelector('input')?.focus();
      });
    } else {
      t.addEventListener('mouseenter', () => open(key));
      t.addEventListener('focus', () => open(key));
    }
  });

  // Hovering another top-level item (logo, actions) leaves the menu like Figma's MOUSE_LEAVE
  nav.querySelectorAll('.nav__list > :not([data-panel])').forEach((el) => {
    el.addEventListener('mouseenter', () => { if (current && current !== 'search') close(); });
  });
  nav.addEventListener('mouseleave', () => { if (current !== 'search') closeTimer = setTimeout(close, 150); });
  nav.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) close(); });
  document.addEventListener('click', (e) => { if (current && !nav.contains(e.target)) close(); });
  nav.addEventListener('focusout', (e) => { if (current && !nav.contains(e.relatedTarget) && e.relatedTarget) close(); });

  // Interactions inside the panel (delegated, panel content is re-rendered)
  panel.addEventListener('click', (e) => {
    const clear = e.target.closest('[data-search-clear]');
    if (clear) {
      const input = clear.parentElement.querySelector('input');
      input.value = '';
      input.focus();
      return;
    }
    const toggle = e.target.closest('[data-filter-toggle]');
    if (toggle) {
      const filter = panel.querySelector('#mega-filter');
      const expanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', expanded);
      filter.hidden = !expanded;
      return;
    }
    const chip = e.target.closest('button.chip, .filter-brand');
    if (chip) chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') !== 'true');
  });

  panel.addEventListener('submit', (e) => e.preventDefault());

  // Dual price slider
  panel.addEventListener('input', (e) => {
    const range = e.target.closest('[data-range]');
    if (!range) return;
    const min = range.querySelector('[data-range-min]');
    const max = range.querySelector('[data-range-max]');
    if (+min.value > +max.value) {
      if (e.target === min) min.value = max.value; else max.value = min.value;
    }
    const pct = (v) => `${(v / MOBILE_FILTER.priceMax) * 100}%`;
    range.style.setProperty('--min', pct(min.value));
    range.style.setProperty('--max', pct(max.value));
    panel.querySelector('[data-price-min]').textContent = fmtPrice(+min.value);
    panel.querySelector('[data-price-max]').textContent = fmtPrice(+max.value);
  });
})();
