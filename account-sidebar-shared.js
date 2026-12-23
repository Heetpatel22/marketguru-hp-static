(function () {
  const apiBase = (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5000/api'
    : '/api';

  function ensureDom() {
    let overlay = document.getElementById('as-overlay');
    let sidebar = document.getElementById('account-sidebar');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'as-overlay';
      overlay.className = 'account-sidebar-overlay';
      document.body.appendChild(overlay);
    }
    if (!sidebar) {
      sidebar = document.createElement('div');
      sidebar.id = 'account-sidebar';
      sidebar.className = 'account-sidebar';
      sidebar.innerHTML = '<div class="as-header"><h2 id="as-title">My Account</h2><button class="as-close" id="as-close-btn">&times;</button></div><div class="as-body" id="as-body"></div>';
      document.body.appendChild(sidebar);
    }
    if (!document.getElementById('as-title')) {
      sidebar.innerHTML = '<div class="as-header"><h2 id="as-title">My Account</h2><button class="as-close" id="as-close-btn">&times;</button></div><div class="as-body" id="as-body"></div>';
    }
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      sidebar.appendChild(toast);
    }
    return { overlay, sidebar, toast };
  }

  function loginMarkup() {
    return `<div class="tabs">
          <style>
            input[type="password"]::-ms-reveal, input[type="password"]::-ms-clear, input[type="password"]::-webkit-contacts-auto-fill-button, input[type="password"]::-webkit-credentials-auto-fill-button { display: none !important; }
          </style>
          <div class="tab active" id="tab-login" onclick="switchTab('login')">Login</div>
        <div class="tab" id="tab-register" onclick="switchTab('register')">Register</div>
      </div>

      <!-- LOGIN PANEL -->
      <div class="form-panel active" id="panel-login">
            <div class="role-select">
              <div class="role-pill active" onclick="selectRole(this,'individual')"
                style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="color: inherit;">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88a9.947 9.947 0 0 1 12.28 0C16.43 19.18 14.03 20 12 20z" />
                </svg>
                Individual
              </div>
              <div class="role-pill" onclick="selectRole(this,'dealer')"
                style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="color: inherit;">
                  <path
                    d="M12 7V3H2v18h20V7H12zm-2 12H4v-2h6v2zm0-4H4v-2h6v2zm0-4H4V9h6v2zm10 8h-8V9h8v10zm-2-8h-4v2h4v-2zm0 4h-4v2h4v-2z" />
                </svg>
                Dealer
              </div>
            </div>
            


            <div class="field">
              <label id="login-label">Mobile Number / Email</label>
              <div class="mobile-input-container">
                <div class="country-code" id="login-country-code">
                  <span>+91</span>
                </div>
                <input type="text" placeholder="Mobile Number or Email" id="loginMobile" oninput="if(!this.value.includes('@') && !/[a-zA-Z]/.test(this.value)) { this.value = this.value.replace(/\D/g, '').slice(0, 10); }">
              </div>
            </div>
            
            <div class="field">
              <label>Password</label>
              <div style="position: relative;">
                <input type="password" placeholder="Enter your password" id="loginPwd" style="padding-right: 40px; width: 100%;">
                <span onclick="window.togglePasswordVisibility('loginPwd', this)" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #64748b; display: flex;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </span>
              </div>
            </div>
            
            <div class="field-row">
              <label class="remember"><input type="checkbox"> Remember me</label>
              <span class="forgot" onclick="showForgotPassword()">Forgot Password?</span>
            </div>

            <button class="btn-login" id="btnLoginMain" onclick="verifyLoginPassword()">Sign In →</button>
            
            <div class="divider" style="margin: 20px 0;"><span>OR</span></div>
            <button class="btn-google" onclick="loginWithGoogle()" style="margin-bottom: 10px;">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>

          <p style="text-align:center; margin-top: 24px; font-size: 14px; color: #64748b;">
            Don't have an account? <a href="#" onclick="switchTab('register')"
              style="color:var(--primary-hover);font-weight:600;text-decoration:underline;">Register free</a>
          </p>
        </div>

      <!-- REGISTER PANEL -->
      <div class="form-panel" id="panel-register">
            <div class="role-select">
              <div class="role-pill active" onclick="selectRole(this,'individual')"
                style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="color: inherit;">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88a9.947 9.947 0 0 1 12.28 0C16.43 19.18 14.03 20 12 20z" />
                </svg>
                Individual
              </div>
              <div class="role-pill" onclick="selectRole(this,'dealer')"
                style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="color: inherit;">
                  <path
                    d="M12 7V3H2v18h20V7H12zm-2 12H4v-2h6v2zm0-4H4v-2h6v2zm0-4H4V9h6v2zm10 8h-8V9h8v10zm-2-8h-4v2h4v-2zm0 4h-4v2h4v-2z" />
                </svg>
                Dealer
              </div>
            </div>

            <!-- INDIVIDUAL FIELDS -->
            <div id="reg-fields-individual">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <div class="field"><label>First Name</label><input type="text" id="regFName" oninput="checkDealerReminder()" placeholder="Raj"></div>
                <div class="field"><label>Last Name</label><input type="text" id="regLName" placeholder="Shah"></div>
              </div>
            </div>

            <!-- DEALER FIELDS -->
            <div id="reg-fields-dealer" style="display:none;">
              <div class="field"><label>Dealership Name</label><input type="text" id="regDealerName"
                  placeholder="Market Guru Motors"></div>
              <div class="field"><label>Address</label><input type="text" id="regAddress" placeholder="123 Main St">
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <div class="field">
                  <label>State</label>
                  <select id="regState"
                    style="width:100%;padding:12px 14px;border:1.5px solid var(--border);border-radius:8px;font-size:14px;font-family:'Inter',sans-serif;">
                    <option value="Gujarat" selected>Gujarat</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div class="field"><label>City</label><input type="text" id="regCity" placeholder="Vadodara"></div>
              </div>
            </div>

            <!-- SHARED -->
            <div class="field">
              <label>Mobile Number</label>
              <div class="mobile-input-container">
                <div class="country-code">
                  <span>+91</span>
                </div>
                <input type="tel" maxlength="10" oninput="if(this.value.length > 10) this.value = this.value.slice(0, 10);" id="regMobile" placeholder="XXXXXX XXXXX">
              </div>
            </div>
            <div class="field">
              <label>Email</label>
              <input type="email" id="regEmail" placeholder="user@example.com">
            </div>
            <div class="field">
              <label>Password</label>
              <div style="position: relative;">
                <input type="password" id="regPwd" placeholder="Create a strong password" style="padding-right: 40px; width: 100%;">
                <span onclick="window.togglePasswordVisibility('regPwd', this)" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #64748b; display: flex;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </span>
              </div>
            </div>

            <button class="btn-login" onclick="registerUser()">Create Account →</button>
        </div>

      <!-- FORGOT PASSWORD PANEL -->
      <div class="form-panel" id="panel-forgot" style="display:none; padding: 20px;">
        <div id="forgot-step-1">
          <h4 style="margin-bottom: 16px;">Reset Password</h4>
          <div class="field">
            <label>Registered Mobile Number</label>
            <div class="mobile-input-container">
              <div class="country-code"><span>+91</span></div>
              <input type="tel" id="forgotMobile" maxlength="10" placeholder="XXXXXX XXXXX" oninput="if(this.value.length > 10) this.value = this.value.slice(0, 10);">
            </div>
          </div>
          <div class="field">
            <label>Registered Email</label>
            <input type="email" id="forgotEmail" placeholder="user@example.com">
          </div>
          <button class="btn-login" onclick="sendForgotPassword()">Send Reset Password &rarr;</button>
          <div class="switch-note"><a onclick="closeForgotPassword()">&larr; Back to Login</a></div>
        </div>
        <div id="forgot-step-2" style="display:none;">
          <h4 style="margin-bottom: 16px;">Verify & Reset Password</h4>
          <div class="field">
            <label>Temporary Password</label>
            <input type="text" id="forgotTempPwd" placeholder="MGH-XXXX-XXXX">
            <small style="color: #64748b; margin-top: 4px; display: block;">Check your email for the temporary password.</small>
          </div>
          <div class="field">
            <label>New Password</label>
            <div style="position: relative;">
              <input type="password" id="forgotNewPwd" placeholder="Enter new password" style="padding-right: 40px; width: 100%;">
              <span onclick="window.togglePasswordVisibility('forgotNewPwd', this)" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #64748b; display: flex;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </span>
            </div>
          </div>
          <div class="field">
            <label>Re-enter New Password</label>
            <div style="position: relative;">
              <input type="password" id="forgotConfirmPwd" placeholder="Re-enter new password" style="padding-right: 40px; width: 100%;">
              <span onclick="window.togglePasswordVisibility('forgotConfirmPwd', this)" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #64748b; display: flex;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </span>
            </div>
          </div>
          <button class="btn-login" onclick="resetPassword()">Reset Password &rarr;</button>
          <div class="switch-note"><a onclick="closeForgotPassword()">&larr; Back to Login</a></div>
        </div>
      </div>`;
  }

  window.renderSidebar = function() {
    const { sidebar } = ensureDom();
    const title = sidebar.querySelector('#as-title');
    const body = sidebar.querySelector('#as-body');
    const currentUser = localStorage.getItem('mg_current_user');
    const mobile = localStorage.getItem('mg_current_user_mobile') || '';
    if (currentUser && currentUser !== 'Guest User') {
      title.textContent = 'My Account';
      body.innerHTML = `<div class="as-user-info"><div class="as-avatar"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88a9.947 9.947 0 0 1 12.28 0C16.43 19.18 14.03 20 12 20z"/></svg></div><div class="as-user-details"><h4>${currentUser}</h4><p>${mobile}</p></div></div><ul class="as-menu"><li><a href="customer-dashboard.html">View My Ad <span>&rsaquo;</span></a></li><li><a href="sell.html">Post a New Ad <span>&rsaquo;</span></a></li><li><a href="customer-dashboard.html">Dashboard <span>&rsaquo;</span></a></li><li><a href="#" id="as-logout-btn">Logout <span>&rsaquo;</span></a></li></ul>`;
      body.querySelector('#as-logout-btn').addEventListener('click', function (e) {
        e.preventDefault();
        ['mg_current_user', 'mg_current_user_mobile', 'mg_current_user_type', 'mg_current_user_email', 'mg_current_user_city'].forEach(k => localStorage.removeItem(k));
        window.location.reload();
      });
    } else {
      title.textContent = 'Login or Register';
      body.innerHTML = loginMarkup();
    }
  };

      window.switchTab = function(tab) {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('tab-' + tab).classList.add('active');
      document.getElementById('panel-' + tab).classList.add('active');
    }
    
    window.togglePasswordVisibility = function(inputId, iconSpan) {
        const input = document.getElementById(inputId);
        if (input) {
            if (input.type === 'password') {
                input.type = 'text';
                iconSpan.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
            } else {
                input.type = 'password';
                iconSpan.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
            }
        }
    }
    
    let currentRole = 'individual';
    window.checkDealerReminder = function() {
      if (!dealerReminderShown) {
        showToast('💡 Are you a Dealer? Please choose to register as a Dealer for more features!');
        dealerReminderShown = true;
      }
    }

    window.selectRole = function(el, role) {
      const panel = el.closest('.form-panel');
      panel.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
      el.classList.add('active');

      if (panel.id === 'panel-register') {
        currentRole = role;
        document.getElementById('reg-fields-individual').style.display = role === 'individual' ? 'block' : 'none';
        document.getElementById('reg-fields-dealer').style.display = role === 'dealer' ? 'block' : 'none';
      } else if (panel.id === 'panel-login') {
        currentRole = role;
        const loginLabel = document.getElementById('login-label');
        const loginInput = document.getElementById('loginMobile');
        if (loginLabel && loginInput) {
            if (role === 'individual') {
                loginLabel.textContent = 'Mobile Number / Email';
                loginInput.placeholder = 'Enter Mobile Number or Email';
            } else {
                loginLabel.textContent = 'Dealer Mobile / Email';
                loginInput.placeholder = 'Enter Dealership Mobile or Email';
            }
        }
      }
    }

    window.cleanMobile = function(value) {
      if (typeof value === 'string' && (value.includes('@') || value.toLowerCase() === 'admin')) return value.trim();
      const digits = String(value || '').replace(/\D/g, '');
      return digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
    }

    window.loginWithGoogle = function() {
      const client_id = '562009513507-a4f15u9520900evihcr2hkr48p86qt2m.apps.googleusercontent.com';
      if (!window.google || !window.google.accounts) {
        const script = document.createElement('script');
        script.src = "https://accounts.google.com/gsi/client";
        script.onload = () => initiateCustomGoogleLogin(client_id);
        document.head.appendChild(script);
      } else {
        initiateCustomGoogleLogin(client_id);
      }
    }

    window.initiateCustomGoogleLogin = function(client_id) {
        const client = window.google.accounts.oauth2.initTokenClient({
            client_id: client_id,
            scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
            callback: (tokenResponse) => {
                if (tokenResponse && tokenResponse.access_token) {
                    window.showToast('Fetching Google profile...');
                    fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                        headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                    })
                    .then(res => res.json())
                    .then(profile => {
                        if (profile && profile.email) {
                            executeGoogleLogin(profile.email, profile.name);
                        } else {
                            window.showToast('❌ Failed to retrieve email from Google.');
                        }
                    })
                    .catch(() => window.showToast('❌ Failed to fetch Google profile.'));
                }
            },
        });
        client.requestAccessToken();
    }

    window.decodeJwtResponse = function(token) {
        let base64Url = token.split('.')[1];
        let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        let jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    }
    
    window.executeGoogleLogin = function(email) {
      if (!mgDB.isBackendOnline()) {
        showToast('Login service is unavailable.');
        return;
      }
      showToast('🔐 Authenticating with Google...');
      fetch(`${mgDB.getApiBase()}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_google_auth: true, email: email, role: currentRole })
      })
      .then(res => {
        if (res.ok) return res.json();
        return res.json().then(d => { throw new Error(d.message || 'Invalid credentials'); });
      })
      .then(data => {
        if (data.status === 'success') {
          localStorage.setItem('mg_current_user', data.user.name);
          localStorage.setItem('mg_current_user_mobile', data.user.mobile || '');
          localStorage.setItem('mg_current_user_email', data.user.email || '');
          localStorage.setItem('mg_current_user_city', data.user.city || '');
          localStorage.setItem('mg_current_user_type', data.user.type || currentRole);
          showToast('✅ Google Login successful! Redirecting...');
          setTimeout(redirectAfterLogin, 1200);
        }
      })
      .catch(err => {
        showToast('❌ Google Login failed: ' + err.message);
      });
    }

    window.redirectAfterLogin = function() {
      const urlParams = new URLSearchParams(window.location.search);
      const redirectUrl = urlParams.get('redirect');
      if (redirectUrl) {
        window.location = redirectUrl;
      } else {
        const userType = localStorage.getItem('mg_current_user_type');
        if (userType === 'admin') {
          window.location = 'dashboard.html';
        } else {
          window.location = 'customer-dashboard.html';
        }
      }
    }

    window.executeLogin = function(id, pwd) {
      const cleanId = window.cleanMobile(id);
      if (!mgDB.isBackendOnline()) {
        showToast('Login service is unavailable. Please start the server and try again.');
        return;
      }
      if (mgDB.isBackendOnline()) {
        showToast('🔐 Authenticating...');
        fetch(`${mgDB.getApiBase()}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: cleanId, password: pwd, role: currentRole })
        })
          .then(res => {
            if (res.ok) return res.json();
            return res.json().then(d => { throw new Error(d.message || 'Invalid credentials'); });
          })
          .then(data => {
            if (data.status === 'success') {
              localStorage.setItem('mg_current_user', data.user.name);
              localStorage.setItem('mg_current_user_mobile', data.user.mobile || cleanId);
              localStorage.setItem('mg_current_user_email', data.user.email || '');
              localStorage.setItem('mg_current_user_city', data.user.city || '');
              localStorage.setItem('mg_current_user_type', data.user.type || data.user.role || currentRole);
              showToast('✅ Login successful! Redirecting...');
              setTimeout(redirectAfterLogin, 1200);
            }
          })
          .catch(err => {
            showToast(err.message);
          });
        return;
      }

      // Save credentials to mock session (Fallback)
      let name = "Guest User";
      let uType = currentRole === 'dealer' ? "dealer" : "private";
      if (cleanId.toLowerCase() === 'admin' || ['9999999999', '9726177679', '6351281483', '9978161760'].includes(cleanId)) {
        if (pwd === 'mkt@guruhp') {
          name = "Super Admin";
          uType = "admin";
          localStorage.setItem('mg_current_user_mobile', cleanId);
        } else {
          showToast('❌ Incorrect Admin Password.');
          return;
        }
      } else if (uType === 'dealer') {
        const dealers = JSON.parse(localStorage.getItem('mg_dealers') || '[]');
        const customers = JSON.parse(localStorage.getItem('mg_customers') || '[]');
        const d = dealers.find(x => x.mobile === id || x.email === id || (id === '9876543210' && pwd === 'password123'));
        if (id === '9876543210' && (pwd === 'password123')) {
          name = "Market Guru Motors";
          localStorage.setItem('mg_current_user_mobile', id);
        } else if (d) {
          if (d.password === pwd) {
            name = d.dealership_name;
            localStorage.setItem('mg_current_user_mobile', d.mobile);
          } else {
            window.showToast('❌ Incorrect password.');
            return;
          }
        } else if (customers.some(x => x.mobile === id || x.email === id)) {
           window.showToast('⚠️ This account is registered as an Individual. Please select Individual to login.');
           return;
        } else {
          window.showToast('❌ Dealer details not found. Please register.');
          return;
        }
      } else {
        const customers = JSON.parse(localStorage.getItem('mg_customers') || '[]');
        const dealers = JSON.parse(localStorage.getItem('mg_dealers') || '[]');
        const c = customers.find(x => x.mobile === id || x.email === id);
        if (c) {
            if (c.password === pwd) {
              name = c.name;
              localStorage.setItem('mg_current_user_mobile', c.mobile);
            } else {
              window.showToast('❌ Incorrect password.');
              return;
            }
        } else if (dealers.some(x => x.mobile === id || x.email === id)) {
           window.showToast('⚠️ This account is registered as a Dealer. Please select Dealer to login.');
           return;
        } else {
          window.showToast('❌ Details not found. Please register.');
          return;
        }
      }
      localStorage.setItem('mg_current_user', name);
      localStorage.setItem('mg_current_user_type', uType);

      showToast('✅ Login successful! Redirecting...');
      setTimeout(redirectAfterLogin, 1500);
    }



    window.verifyLoginPassword = function() {
      const id = window.cleanMobile(document.getElementById('loginMobile').value);
      const pwd = document.getElementById('loginPwd').value;
      if (!id || !pwd) { window.showToast('⚠️ Please enter Mobile number/Email and Password!'); return; }
      if (!id.includes('@') && id.toLowerCase() !== 'admin' && id.length !== 10) {
        window.showToast('⚠️ Mobile number must be exactly 10 digits!');
        return;
      }
      window.executeLogin(id, pwd);
    }

    window.registerUser = function() {
      const mobile = window.cleanMobile(document.getElementById('regMobile').value);
      let uType = currentRole === 'dealer' ? 'dealer' : 'private';

      let fName = '';
      let lName = '';
      let pwd = document.getElementById('regPwd').value;
      let emailStr = document.getElementById('regEmail').value.trim();

      let dealership_name = '';
      let address = '';
      let city = '';
      let state = '';
      
      if (!mobile) { window.showToast('⚠️ Please enter Mobile number!'); return; }
      if (mobile.length !== 10) { window.showToast('⚠️ Mobile number must be exactly 10 digits!'); return; }
      if (!pwd) { window.showToast('⚠️ Please enter Password!'); return; }
      if (!emailStr) { window.showToast('⚠️ Please enter Email!'); return; }

      if (currentRole === 'individual') {
        fName = document.getElementById('regFName').value.trim();
        lName = document.getElementById('regLName').value.trim();
        if (!fName) { showToast('⚠️ Please enter First Name!'); return; }
      } else {
        dealership_name = document.getElementById('regDealerName').value.trim();
        fName = dealership_name;
        address = document.getElementById('regAddress').value.trim();
        city = document.getElementById('regCity').value.trim();
        state = document.getElementById('regState').value;
        if (!dealership_name || !address || !city) {
          showToast('⚠️ Please fill all required Dealership details!');
          return;
        }
      }

      if (mgDB.isBackendOnline()) {
        showToast('💾 Creating account...');
        fetch(`${mgDB.getApiBase()}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fName: fName,
            lName: lName,
            mobile: mobile,
            email: emailStr,
            password: pwd,
            account_type: uType,
            dealership_name: dealership_name,
            address: address,
            city: city,
            state: state
          })
        })
          .then(res => {
            if (res.ok) return res.json();
            return res.json().then(d => { throw new Error(d.message || 'Registration failed'); });
          })
          .then(data => {
            if (data.status === 'success') {
              localStorage.setItem('mg_current_user', data.user.name);
              localStorage.setItem('mg_current_user_mobile', data.user.mobile);
              localStorage.setItem('mg_current_user_email', data.user.email || '');
              localStorage.setItem('mg_current_user_city', data.user.city || '');
              localStorage.setItem('mg_current_user_type', data.user.type);
              showToast('✅ Account created! Redirecting...');
              setTimeout(redirectAfterLogin, 1200);
            }
          })
          .catch(err => {
            showToast(err.message);
          });
        return;
      }

      // Fallback (Offline Mode)
      const uName = currentRole === 'dealer' ? dealership_name : (fName + (lName ? ' ' + lName : ''));
      if (uType === 'private') {
        const customers = mgDB.getCustomers();
        customers.push({
          name: uName,
          mobile: mobile,
          city: '',
          interests: '',
          purchases: '0',
          last: 'Today',
          password: pwd
        });
        localStorage.setItem('mg_customers', JSON.stringify(customers));
      } else {
        const dealers = JSON.parse(localStorage.getItem('mg_dealers') || '[]');
        dealers.push({
          dealership_name: dealership_name,
          address: address,
          state: state,
          city: city,
          email: emailStr,
          mobile: mobile,
          password: pwd
        });
        localStorage.setItem('mg_dealers', JSON.stringify(dealers));
      }

      localStorage.setItem('mg_current_user', uName);
      localStorage.setItem('mg_current_user_mobile', mobile);
      localStorage.setItem('mg_current_user_type', uType);
      showToast('✅ Account created (offline)! Redirecting...');
      setTimeout(redirectAfterLogin, 1200);
    }
    window.showToast = function(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg; t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2500);
    }

  window.showForgotPassword = function() {
  const p1 = document.getElementById('panel-login');
  const p2 = document.getElementById('panel-register');
  const fp = document.getElementById('panel-forgot');
  if(p1) p1.style.display = 'none';
  if(p1) p1.classList.remove('active');
  if(p2) p2.style.display = 'none';
  if(p2) p2.classList.remove('active');
  if(fp) {
     fp.style.display = 'block';
     fp.classList.add('active');
     const step1 = document.getElementById('forgot-step-1');
     const step2 = document.getElementById('forgot-step-2');
     if(step1) step1.style.display = 'block';
     if(step2) step2.style.display = 'none';
  }
  const tabs = document.querySelector('.tabs');
  if(tabs) tabs.style.display = 'none';
};

window.sendForgotPassword = function() {
  const mobile = window.cleanMobile(document.getElementById('forgotMobile').value.trim());
  const email = document.getElementById('forgotEmail').value.trim();
  if(!mobile || mobile.length !== 10) return window.showToast('Please enter a valid 10-digit mobile number.');
  if(!email) return window.showToast('Please enter your registered email address.');

  fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mobile: mobile, email: email })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success) {
       showToast(data.message || 'Temporary password sent to registered email!');
       document.getElementById('forgot-step-1').style.display = 'none';
       document.getElementById('forgot-step-2').style.display = 'block';
    } else {
       showToast(data.error || 'Failed to send reset email.');
    }
  })
  .catch(e => showToast('Error sending reset request.'));
};

window.resetPassword = function() {
  const mobile = document.getElementById('forgotMobile').value.trim();
  const email = document.getElementById('forgotEmail').value.trim();
  const tempPwd = document.getElementById('forgotTempPwd').value.trim();
  const newPwd = document.getElementById('forgotNewPwd').value;
  const confirmPwd = document.getElementById('forgotConfirmPwd').value;

  if(!tempPwd || !newPwd || !confirmPwd) return showToast('Please fill all fields.');
  if(newPwd !== confirmPwd) return showToast('Passwords do not match!');
  if(newPwd.length < 6) return showToast('New password must be at least 6 characters.');

  fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mobile: mobile, email: email, temp_password: tempPwd, new_password: newPwd })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success) {
      showToast('Password reset successfully! You can now login.');
      window.closeForgotPassword();
    } else {
      showToast(data.error || 'Failed to reset password.');
    }
  })
  .catch(e => showToast('Error resetting password.'));
};

window.closeForgotPassword = function() {
    const p1 = document.getElementById('panel-login');
    const p2 = document.getElementById('panel-register');
    const fp = document.getElementById('panel-forgot');
    if(fp) { fp.style.display = 'none'; fp.classList.remove('active'); }
    if(p2) { p2.style.display = 'none'; p2.classList.remove('active'); }
    if(p1) { p1.style.display = 'block'; p1.classList.add('active'); }

    const tabs = document.querySelector('.tabs');
    if(tabs) tabs.style.display = 'flex';
    if(typeof window.switchTab === 'function') window.switchTab('login');
  };

  window.cleanMobile = function(value) {
    const digits = String(value || '').replace(/\D/g, '');
    return digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  };

  function bind() {
    const { overlay, sidebar } = ensureDom();
    const btn = document.getElementById('nav-account-btn') || document.querySelector('.nav-account-circle');
    const close = sidebar.querySelector('#as-close-btn');

    const currentUser = localStorage.getItem('mg_current_user');
    if (currentUser && currentUser !== 'Guest User') {
      const name = encodeURIComponent(currentUser);
      const avatarUrl = `https://ui-avatars.com/api/?name=${name}&background=f97316&color=fff&rounded=true`;
      if (btn) {
        btn.innerHTML = `<img src="${avatarUrl}" alt="Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%; display: block;" />`;
        btn.style.padding = '0';
        btn.style.overflow = 'hidden';
      }
    }

    const open = function (e) {
      if (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      const user = localStorage.getItem('mg_current_user');
      if (user && user !== 'Guest User') {
        const mobile = localStorage.getItem('mg_current_user_mobile');
        window.location.href = ['9999999999', '9726177679', '6351281483', '9978161760'].includes((mobile || '').replace(/\s+/g, '')) ? 'dashboard.html' : 'customer-dashboard.html';
      } else {
        window.renderSidebar();
        sidebar.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        const bn = document.getElementById('mobileBottomNav');
        if (bn) bn.classList.add('nav-scrolled');
      }
    };
    const closePanel = function () {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      const bn = document.getElementById('mobileBottomNav');
      if (bn && window.scrollY <= 50) bn.classList.remove('nav-scrolled');
    };
    if (btn) {
      btn.addEventListener('click', open, true);
      btn.onclick = open;
      if (btn.tagName === 'A') btn.href = '#';
    }
    overlay.onclick = closePanel;
    if (close) close.onclick = closePanel;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
