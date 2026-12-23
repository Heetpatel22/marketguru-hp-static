(function() {
  // Inject Wishlist Modal HTML if it doesn't exist
  if (!document.getElementById('wishlistModal')) {
    const modalHTML = `
      <!-- WISHLIST MODAL -->
      <div class="modal-overlay" id="wishlistModal" style="display:none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.4); z-index: 100000; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
        <div class="modal-box" style="background: #fff; max-width: 900px; width: 95%; max-height: 85vh; display: flex; flex-direction: column; padding: 24px; border-radius: 12px; border: 1px solid #e5e7eb; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); color: var(--text, #1e293b);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <div class="modal-title" style="margin: 0; display:flex; align-items:center; gap:8px; font-size: 22px; font-weight: 700;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#F43F5E"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              My Wishlist
            </div>
            <button onclick="closeModal('wishlistModal')" style="background: transparent; border: none; font-size: 24px; color: #64748b; cursor: pointer; padding: 0;">&times;</button>
          </div>
          <div class="modal-sub" style="margin-bottom: 24px; font-size: 13px; color: #64748b;">Cars you've saved for later.</div>
          <div id="wishlistContainer" style="overflow-y: auto; flex: 1; padding-right: 8px; display: flex; flex-direction: column;">
            <!-- Wishlist items injected here -->
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  window.openWishlistModal = async function() {
    const modal = document.getElementById('wishlistModal');
    if (!modal) return;
    
    // Auth check
    const currentUser = localStorage.getItem('mg_current_user');
    if (!currentUser || currentUser === 'Guest User') {
       if (typeof showToast === 'function') showToast("Please login to view your wishlist");
       const accountBtn = document.getElementById('nav-account-btn') || document.querySelector('.nav-account-circle') || document.querySelector('.user-profile');
       if (accountBtn) {
         accountBtn.click();
       } else {
         window.location.href = 'login.html';
       }
       return;
    }

    modal.style.display = 'flex';
    modal.classList.add('show');
    
    const container = document.getElementById('wishlistContainer');
    const wishlistedIds = (typeof mgDB !== 'undefined') ? mgDB.getWishlist() : [];
    
    if (!wishlistedIds || wishlistedIds.length === 0) {
      container.innerHTML = '<div style="padding: 40px; text-align: center; color: #64748b;">No saved cars yet. Browse our catalog and click "Save"!</div>';
      return;
    }
    
    const cars = wishlistedIds.map(id => mgDB.getCarById(id)).filter(c => c !== null);
    
    let html = `<div style="display: flex; flex-direction: column; gap: 16px; padding: 8px 0;">`;
    
    html += cars.map(c => {
      let images = [];
      if (typeof c.images === 'string') {
        try { images = JSON.parse(c.images); } catch(e){}
      } else if (Array.isArray(c.images)) {
        images = c.images;
      }
      const imgHtml = (images && images.length > 0) ? 
        `<img src="${images[0]}" style="width:100px;height:75px;object-fit:cover;border-radius:8px;" />` : 
        (c.image ? `<img src="${c.image}" style="width:100px;height:75px;object-fit:cover;border-radius:8px;" />` : 
        `<div style="width:100px;height:75px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;font-size:32px;border-radius:8px;">🚗</div>`);
        
      const priceDisp = c.priceN ? (c.priceN / 100000).toFixed(2) + ' Lakh' : c.price;
      
      return `
      <div style="background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px;">
        <div style="display: flex; gap: 12px; margin-bottom: 16px; align-items: flex-start;">
          <div style="flex-shrink: 0;">
            ${imgHtml}
          </div>
          <div style="flex: 1;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
              <h4 style="font-size: 15px; font-weight: 700; color: #1e293b; margin: 0; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${c.name}</h4>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" style="flex-shrink: 0; margin-left: 8px;"><path d="M9 18l6-6-6-6"/></svg>
            </div>
            <div style="font-size: 16px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">₹ ${priceDisp}</div>
            <div style="font-size: 13px; color: #64748b;">${c.km || '0'} km | ${c.fuel}</div>
          </div>
        </div>
        
        <div style="display: flex; gap: 8px;">
          <button onclick="window.location='car-detail.html?id=${c.id}'" style="flex: 1; padding: 12px; background: #ea580c; color: white; border: none; border-radius: 6px; font-weight: 600; font-size: 14px; cursor: pointer; transition: 0.2s;">View Seller Details</button>
          <button onclick="window.removeFromWishlist(${c.id})" style="width: 44px; height: 44px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #64748b; cursor: pointer; transition: 0.2s; flex-shrink: 0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </div>
      </div>
      `;
    }).join('');
    
    html += `</div>`;
    
    html += `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 20px 16px 0;">
        <div style="font-size: 14px; color: #64748b; font-weight: 600;">Total Cars: <span style="color: #ea580c;">${cars.length}</span></div>
        <button onclick="window.location='buy-cars.html'" style="display: flex; align-items: center; gap: 8px; background: transparent; border: 1.5px solid #f97316; color: #ea580c; font-weight: 600; font-size: 14px; padding: 10px 20px; border-radius: 8px; cursor: pointer; transition: 0.2s;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="8" rx="2" ry="2"></rect><path d="M5 11l2-5h10l2 5"></path><circle cx="7" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle></svg>
          View All Cars
        </button>
      </div>
    `;
    
    container.innerHTML = html;
  };

  if (typeof window.closeModal !== 'function') {
    window.closeModal = function(id) {
      const modal = document.getElementById(id);
      if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('show');
      }
    };
  }

  window.removeFromWishlist = function(carId) {
    if (typeof mgDB !== 'undefined') {
      mgDB.toggleWishlist(carId);
      if (typeof showToast === 'function') showToast('❌ Removed from saved list');
      openWishlistModal();
      if (typeof renderCars === 'function') renderCars();
    }
  };

  // Close modal when clicking outside
  document.addEventListener('click', function(e) {
    const modal = document.getElementById('wishlistModal');
    if (modal && e.target === modal) {
      closeModal('wishlistModal');
    }
  });

  // Inject Mobile Bottom Navigation Bar dynamically
  function injectBottomNav() {
    if (window.location.pathname.includes('car-detail.html')) return;
    if (document.getElementById('mobileBottomNav')) return;
    const bottomNavHTML = `
      <div id="mobileBottomNav" class="dash-wrap">
        <div class="dock">
          <button class="dock-item" id="btn-nav-home" onclick="window.location='index.html'">
            <div class="ic-wrap"><svg class="ic" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></div>
            <span class="lb">Home</span>
          </button>

          <button class="dock-item" id="btn-nav-buy" onclick="window.location='buy-cars.html'">
            <div class="ic-wrap"><svg class="ic" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M7 17h10" /></svg></div>
            <span class="lb">Buy</span>
          </button>

          <button class="dock-item" id="btn-nav-sell" onclick="window.location='sell.html'">
            <div class="ic-wrap"><svg class="ic" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line><text x="12" y="16" font-size="10" font-family="Arial" fill="currentColor" stroke="none" text-anchor="middle" font-weight="bold">$</text></svg></div>
            <span class="lb">Sell</span>
          </button>

          <button class="dock-item" id="btn-nav-saved" onclick="openWishlistModal()">
            <div class="ic-wrap"><svg class="ic" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></div>
            <span class="lb">Saved</span>
          </button>

          <button class="dock-item" id="btn-nav-account" onclick="handleAccountClick()">
            <div class="ic-wrap"><svg class="ic" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
            <span class="lb">Account</span>
          </button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', bottomNavHTML);
    
    // Highlight active button based on current URL path
    const path = window.location.pathname;
    let activeId = 'btn-nav-home';
    if (path.includes('buy-cars.html')) {
      activeId = 'btn-nav-buy';
    } else if (path.includes('customer-dashboard.html')) {
      activeId = 'btn-nav-account';
    } else if (path.includes('sell.html')) {
      activeId = '';
    }
    
    if (activeId) {
      const activeBtn = document.getElementById(activeId);
      if (activeBtn) activeBtn.classList.add('active');
    }
  }

  window.ignite = function(el){
    const key = el.querySelector('.key-ic');
    const spark = el.querySelector('.spark');
    if(key) key.classList.add('turn');
    if(spark) {
      spark.classList.remove('go');
      void spark.offsetWidth;
      spark.classList.add('go');
    }
    setTimeout(() => { if(key) key.classList.remove('turn'); }, 550);
  };

  window.handleAccountClick = function() {
    const currentUser = localStorage.getItem('mg_current_user');
    if (!currentUser || currentUser === 'Guest User') {
      if (typeof showToast === 'function') showToast("Please login to access your account");
      const accountBtn = document.getElementById('nav-account-btn') || document.querySelector('.nav-account-circle') || document.querySelector('.user-profile');
      if (accountBtn) {
        accountBtn.click();
      } else {
        window.location.href = 'login.html';
      }
    } else {
      window.location.href = 'customer-dashboard.html';
    }
  };

  // Touch Swipe Gesture Navigation
  let touchStartX = 0;
  let touchEndX = 0;
  
  function handleGesture() {
    const swipeThreshold = 80;
    const diff = touchEndX - touchStartX;
    const path = window.location.pathname;
    
    if (path.includes('car-detail.html')) return;
    
    const isHome = path.includes('index.html') || path === '/' || path.endsWith('/') || (!path.includes('buy-cars.html') && !path.includes('sell.html') && !path.includes('about.html') && !path.includes('dashboard.html') && !path.includes('customer-dashboard.html'));
    const isBuy = path.includes('buy-cars.html');
    const isSell = path.includes('sell.html');
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff < 0) {
        // Swipe Left -> Next Tab
        if (isHome) smoothNavigate('buy-cars.html');
        else if (isBuy) smoothNavigate('sell.html');
      } else {
        // Swipe Right -> Prev Tab
        if (isSell) smoothNavigate('buy-cars.html');
        else if (isBuy) smoothNavigate('index.html');
      }
    }
  }

  function smoothNavigate(url) {
    document.body.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateX(' + (url.includes('index') ? '30px' : '-30px') + ')';
    setTimeout(() => {
      window.location.href = url;
    }, 180);
  }
  
  document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
  }, { passive: true });

  // Scroll event listener to show/hide bottom nav
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', function() {
    const bottomNav = document.getElementById('mobileBottomNav');
    if (!bottomNav) return;
    
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      // Scrolling down
      bottomNav.classList.add('nav-scrolled');
    } else {
      // Scrolling up
      bottomNav.classList.remove('nav-scrolled');
    }
    lastScrollY = currentScrollY;
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectBottomNav);
  } else {
    injectBottomNav();
  }

})();
