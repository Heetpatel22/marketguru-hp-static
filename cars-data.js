// Market Guru HP - Static Frontend Data & LocalStorage Connector (Vercel Ready)

const STATIC_CAR_CATALOG = [
  { id: 1, name: 'Maruti Suzuki', models: [{ id: 101, name: 'Swift' }, { id: 102, name: 'Baleno' }, { id: 103, name: 'Brezza' }, { id: 104, name: 'Dzire' }, { id: 105, name: 'Ertiga' }] },
  { id: 2, name: 'Hyundai', models: [{ id: 201, name: 'Creta' }, { id: 202, name: 'i20' }, { id: 203, name: 'Venue' }, { id: 204, name: 'Verna' }] },
  { id: 3, name: 'Tata', models: [{ id: 301, name: 'Nexon' }, { id: 302, name: 'Harrier' }, { id: 303, name: 'Punch' }, { id: 304, name: 'Altroz' }] },
  { id: 4, name: 'Mahindra', models: [{ id: 401, name: 'XUV700' }, { id: 402, name: 'Scorpio-N' }, { id: 403, name: 'Thar' }] },
  { id: 5, name: 'Honda', models: [{ id: 501, name: 'City' }, { id: 502, name: 'Amaze' }, { id: 503, name: 'Elevate' }] },
  { id: 6, name: 'Toyota', models: [{ id: 601, name: 'Innova Crysta' }, { id: 602, name: 'Fortuner' }, { id: 603, name: 'Glanza' }] },
  { id: 7, name: 'Kia', models: [{ id: 701, name: 'Seltos' }, { id: 702, name: 'Sonet' }, { id: 703, name: 'Carens' }] },
  { id: 8, name: 'MG', models: [{ id: 801, name: 'Hector' }, { id: 802, name: 'Astor' }] },
  { id: 9, name: 'Volkswagen', models: [{ id: 901, name: 'Virtus' }, { id: 902, name: 'Taigun' }] },
  { id: 10, name: 'Skoda', models: [{ id: 1001, name: 'Slavia' }, { id: 1002, name: 'Kushaq' }] },
  { id: 11, name: 'BMW', models: [{ id: 1101, name: '3 Series' }, { id: 1102, name: 'X1' }] },
  { id: 12, name: 'Mercedes-Benz', models: [{ id: 1201, name: 'C-Class' }, { id: 1202, name: 'GLA' }] }
];
window.STATIC_CAR_CATALOG = STATIC_CAR_CATALOG;

const DEFAULT_USED_CARS = [
  { id: 1, name: 'Maruti Suzuki Swift VXi', brand: 'Maruti Suzuki', model: 'Swift', year: 2022, km: '24,500', price: '5.45', fuel: 'Petrol', trans: 'Manual', city: 'Vadodara', owner: '1st Owner', reg_no: 'GJ-06-AB-1234', color: 'Midnight Blue', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'dealer' },
  { id: 2, name: 'Hyundai Creta SX (O)', brand: 'Hyundai', model: 'Creta', year: 2023, km: '18,200', price: '14.80', fuel: 'Diesel', trans: 'Automatic', city: 'Ahmedabad', owner: '1st Owner', reg_no: 'GJ-01-CD-5678', color: 'Ocean Blue', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'dealer' },
  { id: 3, name: 'Tata Nexon XZ+ Dark', brand: 'Tata', model: 'Nexon', year: 2022, km: '31,000', price: '9.65', fuel: 'Petrol', trans: 'Manual', city: 'Surat', owner: '1st Owner', reg_no: 'GJ-05-EF-9012', color: 'Atlas Black', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'private' },
  { id: 4, name: 'Honda City ZX CVT', brand: 'Honda', model: 'City', year: 2021, km: '36,400', price: '11.20', fuel: 'Petrol', trans: 'Automatic', city: 'Vadodara', owner: '1st Owner', reg_no: 'GJ-06-GH-3456', color: 'Lunar Silver', image: 'blue_car.png', images: ['blue_car.png'], verified: false, user_type: 'private' },
  { id: 5, name: 'Mahindra XUV700 AX7', brand: 'Mahindra', model: 'XUV700', year: 2023, km: '14,800', price: '21.50', fuel: 'Diesel', trans: 'Automatic', city: 'Ahmedabad', owner: '1st Owner', reg_no: 'GJ-01-IJ-7890', color: 'Midnight Black', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'dealer' },
  { id: 6, name: 'Toyota Innova Crysta VX', brand: 'Toyota', model: 'Innova Crysta', year: 2020, km: '52,000', price: '17.90', fuel: 'Diesel', trans: 'Manual', city: 'Rajkot', owner: '1st Owner', reg_no: 'GJ-03-KL-2345', color: 'Pearl White', image: 'blue_car.png', images: ['blue_car.png'], verified: false, user_type: 'dealer' },
  { id: 7, name: 'Kia Seltos HTX IVT', brand: 'Kia', model: 'Seltos', year: 2022, km: '27,300', price: '13.40', fuel: 'Petrol', trans: 'Automatic', city: 'Vadodara', owner: '1st Owner', reg_no: 'GJ-06-MN-6789', color: 'Imperial Blue', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'dealer' },
  { id: 8, name: 'Maruti Suzuki Baleno Alpha', brand: 'Maruti Suzuki', model: 'Baleno', year: 2023, km: '12,100', price: '7.85', fuel: 'Petrol', trans: 'Manual', city: 'Surat', owner: '1st Owner', reg_no: 'GJ-05-OP-1122', color: 'Nexa Blue', image: 'blue_car.png', images: ['blue_car.png'], verified: false, user_type: 'private' },
  { id: 9, name: 'Volkswagen Virtus GT', brand: 'Volkswagen', model: 'Virtus', year: 2023, km: '16,500', price: '15.60', fuel: 'Petrol', trans: 'Automatic', city: 'Ahmedabad', owner: '1st Owner', reg_no: 'GJ-01-QR-3344', color: 'Rising Blue', image: 'blue_car.png', images: ['blue_car.png'], verified: true, user_type: 'dealer' }
];

const DEFAULT_LEADS = [
  { name: 'Arjun Mehta', mobile: '98765-43210', car: 'Maruti Swift', budget: '4-6L', source: 'Website', stage: 'negotiation', assigned: 'Rahul S.', date: '12 Jun' },
  { name: 'Priya Shah', mobile: '87654-32109', car: 'Honda City', budget: '8-12L', source: 'Walk-in', stage: 'test-drive', assigned: 'Priya P.', date: '12 Jun' },
  { name: 'Kiran Patel', mobile: '76543-21098', car: 'Toyota Innova', budget: '15-20L', source: 'Referral', stage: 'new', assigned: 'Rahul S.', date: '11 Jun' },
  { name: 'Suresh Joshi', mobile: '65432-10987', car: 'Tata Nexon', budget: '10-12L', source: 'Social', stage: 'new', assigned: 'Amit J.', date: '11 Jun' },
  { name: 'Meera Trivedi', mobile: '54321-09876', car: 'Hyundai Creta', budget: '8-10L', source: 'Website', stage: 'contacted', assigned: 'Priya P.', date: '10 Jun' },
  { name: 'Rahul Gupta', mobile: '43210-98765', car: 'Kia Seltos', budget: '12-16L', source: 'Phone', stage: 'won', assigned: 'Rahul S.', date: '9 Jun' },
  { name: 'Anita Roy', mobile: '32109-87654', car: 'Maruti Baleno', budget: '5-7L', source: 'Website', stage: 'lost', assigned: 'Amit J.', date: '8 Jun' }
];

const DEFAULT_ENQUIRIES = [
  { name: 'Mohan Lal', car: 'Maruti Swift VXi 2021', query: 'Is first owner? Service history?', date: '12 Jun 2:30pm', status: 'new' },
  { name: 'Sunita Patel', car: 'Honda City ZX', query: 'What is lowest price possible?', date: '12 Jun 1:15pm', status: 'new' },
  { name: 'Vijay Shah', car: 'Tata Nexon XZ+', query: 'Still available? Can I test drive?', date: '11 Jun 4:00pm', status: 'replied' },
  { name: 'Kavita Mehta', car: 'Toyota Fortuner', query: 'Any warranty left? Exchange possible?', date: '11 Jun 11:30am', status: 'replied' },
  { name: 'Dilip Chauhan', car: 'Kia Seltos HTX', query: 'What accessories are included?', date: '10 Jun 3:45pm', status: 'closed' }
];

const DEFAULT_CUSTOMERS = [
  { name: 'Arjun Mehta', mobile: '+91 98765-43210', city: 'Vadodara', interests: 'Sedan, Budget 5-8L', purchases: '1', last: '12 Jun 2025' },
  { name: 'Priya Shah', mobile: '+91 87654-32109', city: 'Ahmedabad', interests: 'SUV, Automatic', purchases: '0', last: '12 Jun 2025' },
  { name: 'Kiran Patel', mobile: '+91 76543-21098', city: 'Vadodara', interests: 'MUV, Diesel', purchases: '2', last: '10 Jun 2025' },
  { name: 'Rahul Gupta', mobile: '+91 65432-10987', city: 'Surat', interests: 'Hatchback', purchases: '1', last: '9 Jun 2025' },
  { name: 'Meera Trivedi', mobile: '+91 54321-09876', city: 'Vadodara', interests: 'SUV, Petrol', purchases: '0', last: '10 Jun 2025' }
];

const DEFAULT_FOLLOWUPS = [
  { customer: 'Kiran Patel', car: 'Toyota Innova', due: 'Today 4:00 PM', type: 'Phone Call', notes: 'Discuss price drop', status: 'pending', assigned: 'Rahul S.' },
  { customer: 'Suresh Joshi', car: 'Tata Nexon', due: 'Today 6:00 PM', type: 'WhatsApp', notes: 'Send updated photos', status: 'pending', assigned: 'Amit J.' },
  { customer: 'Meera Trivedi', car: 'Hyundai Creta', due: 'Tomorrow 10AM', type: 'Test Drive', notes: 'Confirm time', status: 'scheduled', assigned: 'Priya P.' },
  { customer: 'Dilip Chauhan', car: 'Kia Seltos', due: 'Yesterday', type: 'Phone Call', notes: 'Follow up on offer', status: 'overdue', assigned: 'Rahul S.' },
  { customer: 'Mohan Lal', car: 'Swift VXi', due: '13 Jun 2PM', type: 'Visit', notes: 'Show car', status: 'scheduled', assigned: 'Amit J.' }
];

const DEFAULT_REVENUE = [
  { date: '12 Jun', car: 'Maruti Swift VXi 2021', buyer: 'Arjun Mehta', sale: '₹5.20L', cost: '₹4.10L', profit: '₹1.10L', mode: 'Bank Transfer' },
  { date: '10 Jun', car: 'Kia Seltos HTX', buyer: 'Rahul Gupta', sale: '₹14.50L', cost: '₹12.80L', profit: '₹1.70L', mode: 'Loan (HDFC)' },
  { date: '8 Jun', car: 'Honda Amaze S', buyer: 'Sunita Patel', sale: '₹7.20L', cost: '₹6.30L', profit: '₹0.90L', mode: 'Cash' },
  { date: '6 Jun', car: 'Tata Harrier XZ', buyer: 'Vikram Shah', sale: '₹17.80L', cost: '₹16.00L', profit: '₹1.80L', mode: 'Loan (SBI)' },
  { date: '4 Jun', car: 'Maruti Dzire ZXi', buyer: 'Pooja Mehta', sale: '₹8.10L', cost: '₹7.20L', profit: '₹0.90L', mode: 'Bank Transfer' }
];

const DEFAULT_STAFF = [
  { name: 'Rajesh Patel', email: 'rajesh@marketguruhp.in', role: 'Super Admin', dept: 'Management', status: 'active', last: 'Just now' },
  { name: 'Rahul Sharma', email: 'rahul@marketguruhp.in', role: 'Sales Manager', dept: 'Sales', status: 'active', last: '10 min ago' },
  { name: 'Priya Patel', email: 'priya@marketguruhp.in', role: 'Executive', dept: 'Sales', status: 'active', last: '1 hr ago' },
  { name: 'Amit Joshi', email: 'amit@marketguruhp.in', role: 'Executive', dept: 'Sales', status: 'active', last: '2 hr ago' },
  { name: 'Neha Verma', email: 'neha@marketguruhp.in', role: 'Finance', dept: 'Finance', status: 'active', last: 'Yesterday' },
  { name: 'Deepak Shah', email: 'deepak@marketguruhp.in', role: 'Executive', dept: 'Sales', status: 'inactive', last: '3 days ago' }
];

// Database API connector settings
const apiBase = (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') 
    ? 'http://localhost:5000/api' 
    : '/api';
let isBackendConnected = false;

// Local Memory State Cache loaded from Backend or local storage
let carsState = [];
let leadsState = [];
let enquiriesState = [];
let customersState = [];
let followupsState = [];
let revenueState = [];
let staffState = [];
let wishlistState = [];
let subscriptionsState = [];
let dealersState = [];
let trafficState = [];
let advertisementState = null;
let promoBannersState = {};
let settingsState = {};

// Helper to load/save JSON from localStorage (used in fallback mode)
function getDB(key, defaultValue) {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return defaultValue;
  }
}

function saveDB(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Static mode: avoid blocking synchronous XHR requests when no backend is deployed
function requestSync(method, endpoint, payload = null) {
  return null;
}

// Asynchronous HTTP Request helper (no-op in static mode)
async function requestAsync(method, endpoint, payload = null) {
  return null;
}

// Initialize static catalog & localStorage state immediately (zero network delay)
async function initializeDatabase() {
  isBackendConnected = false;
  const userCars = getDB('mg_user_cars', []);
  carsState = [...DEFAULT_USED_CARS, ...userCars];
  leadsState = getDB('mg_leads', DEFAULT_LEADS);
  enquiriesState = getDB('mg_enquiries', DEFAULT_ENQUIRIES);
  customersState = getDB('mg_customers', DEFAULT_CUSTOMERS);
  followupsState = getDB('mg_followups', DEFAULT_FOLLOWUPS);
  revenueState = getDB('mg_revenue', DEFAULT_REVENUE);
  staffState = getDB('mg_staff', DEFAULT_STAFF);
  dealersState = getDB('mg_dealers', []);
}

// Perform initial synchronization and expose the ready promise
const dbReady = initializeDatabase();
window.mgDBReady = dbReady;

dbReady.then(() => {
  document.dispatchEvent(new Event('mgDBReady'));
});

// Database Interface Implementation
const db = {
  isBackendOnline: () => isBackendConnected,
  getApiBase: () => apiBase,
  getSetting: (key) => settingsState[key],

  getUsedCars: () => {
    return carsState.filter(c => !c.is_deleted && !c.is_sold);
  },
  getAllCars: () => {
    return carsState;
  },
  getNewCars: () => [],
  getLeads: () => {
    return leadsState;
  },
  getEnquiries: () => {
    return enquiriesState;
  },
  getCustomers: () => {
    return customersState;
  },
  getFollowups: () => {
    return followupsState;
  },
  getRevenue: () => {
    return revenueState;
  },
  getStaff: () => {
    return staffState;
  },
  getDealers: () => {
    return dealersState;
  },
  getTraffic: () => {
    return trafficState;
  },
  getAdvertisement: () => {
    return advertisementState;
  },
  getPromoBanners: () => {
    return promoBannersState;
  },

  getCarById: (id) => {
    id = parseInt(id);
    const car = carsState.find(c => c.id === id);
    if (car) return { ...car, isNew: false };
    return null;
  },

  getCarByIdAsync: async (id) => {
    id = parseInt(id);
    
    // Always fetch from backend to ensure we have full details (images, desc)
    if (isBackendConnected) {
      try {
        const res = await fetch(apiBase + '/cars/' + id);
        const data = await res.json();
        if (data && data.status === 'success' && data.car) {
          return { ...data.car, isNew: false };
        }
      } catch (e) { console.error(e); }
    }
    
    // Fallback to local state if offline or fetch failed
    const car = carsState.find(c => c.id === id);
    if (car) return { ...car, isNew: false };
    
    return null;
  },

  addUserCar: (car) => {
    // Standardize input fields
    car.verified = car.verified || false;
    car.color = car.color || '#e8eef5';
    car.emoji = car.emoji || '🚗';
    car.features = typeof car.features === 'string' ? car.features.split(',').map(s => s.trim()) : (car.features || []);

    if (isBackendConnected) {
      // Send write to API
      const result = requestSync('POST', 'cars', {
        name: car.name,
        year: car.year,
        price: car.price,
        priceN: car.priceN,
        km: car.km,
        fuel: car.fuel,
        trans: car.trans,
        owner: car.owner,
        color: car.color,
        emoji: car.emoji,
        image: car.image,
        city: car.city,
        desc: car.desc,
        features: car.features,
        verified: car.verified ? 1 : 0,
        regNo: car.regNo || '',
        insurance: car.insurance || '',
        images: car.images || [],
        listed_by: localStorage.getItem('mg_current_user_mobile'),
        user_type: localStorage.getItem('mg_current_user_type') || 'private'
      });
      if (result && result.status === 'success') {
        carsState.push(result.car);
        return result.car;
      }
    }

    // Local Storage Fallback
    const userCars = getDB('mg_user_cars', []);
    const nextId = 1000 + userCars.length;
    car.id = nextId;
    car.emi = car.emi || Math.round(car.priceN * 0.019).toLocaleString('en-IN') + '/mo';
    car.listed_by = localStorage.getItem('mg_current_user_mobile') || '';
    userCars.push(car);
    saveDB('mg_user_cars', userCars);
    carsState.push(car);
    return car;
  },

  // Fetch all cars listed by the current user (with mobile normalization)
  getUserListings: (mobile) => {
    const bare = (m) => String(m || '').replace(/[\s\-\+]/g, '').replace(/^91(\d{10})$/, '$1');
    const userBare = bare(mobile);

    if (isBackendConnected) {
      const result = requestSync('POST', 'cars/by-user', { mobile: mobile });
      if (result && result.status === 'success') {
        return result.cars;
      }
    }

    // Fallback: check localStorage user_cars with normalized mobile
    const userCars = getDB('mg_user_cars', []);
    return userCars.filter(c => bare(c.listed_by) === userBare);
  },

  // Update a listing's price/km/description
  updateListing: (carId, updates, mobile) => {
    carId = parseInt(carId);
    if (isBackendConnected) {
      const result = requestSync('POST', 'cars/update', { car_id: carId, mobile: mobile, ...updates });
      if (result && result.status === 'success') {
        const car = carsState.find(c => c.id === carId);
        if (car) Object.assign(car, updates);
        return true;
      }
    }

    // Fallback
    const userCars = getDB('mg_user_cars', []);
    const idx = userCars.findIndex(c => c.id === carId);
    if (idx !== -1) {
      Object.assign(userCars[idx], updates);
      saveDB('mg_user_cars', userCars);
      const car = carsState.find(c => c.id === carId);
      if (car) Object.assign(car, updates);
      return true;
    }
    return false;
  },

  // Remove a listing (seller removes their own car)
  removeListing: (carId, mobile) => {
    carId = parseInt(carId);
    if (isBackendConnected) {
      const result = requestSync('POST', 'cars/delete', { car_id: carId, mobile: mobile });
      if (result && result.status === 'success') {
        const car = carsState.find(c => c.id === carId);
        if (car) {
          car.is_deleted = 1;
          car.deleted_at = new Date().toISOString();
        }
        return true;
      }
    }

    // Fallback
    const userCars = getDB('mg_user_cars', []);
    const idx = userCars.findIndex(c => c.id === carId);
    if (idx !== -1) {
      userCars[idx].is_deleted = 1;
      userCars[idx].deleted_at = new Date().toISOString();
      saveDB('mg_user_cars', userCars);
      const car = carsState.find(c => c.id === carId);
      if (car) {
        car.is_deleted = 1;
        car.deleted_at = new Date().toISOString();
      }
      return true;
    }
    return false;
  },

  addEnquiry: (enquiry) => {
    enquiry.date = enquiry.date || new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    enquiry.status = 'new';

    if (isBackendConnected) {
      const result = requestSync('POST', 'enquiries', enquiry);
      if (result && result.status === 'success') {
        enquiriesState.unshift(result.enquiry);
        // Refresh leads as adding an enquiry creates a lead on the backend
        const leadsRes = requestSync('GET', 'init');
        if (leadsRes && leadsRes.status === 'success') {
          leadsState = leadsRes.leads;
        }
        return;
      }
    }

    // Local Storage Fallback
    const enquiries = getDB('mg_enquiries', DEFAULT_ENQUIRIES);
    enquiries.unshift(enquiry);
    saveDB('mg_enquiries', enquiries);
    enquiriesState = enquiries;

    const leads = getDB('mg_leads', DEFAULT_LEADS);
    leads.unshift({
      name: enquiry.name,
      mobile: enquiry.mobile || '98765-XXXXX',
      car: enquiry.car,
      budget: enquiry.budget || 'Any',
      source: 'Website',
      stage: 'new',
      assigned: 'Rahul Sharma',
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    });
    saveDB('mg_leads', leads);
    leadsState = leads;
  },

  getWishlist: () => {
    const loggedMobile = localStorage.getItem('mg_current_user_mobile') || '';
    if (isBackendConnected && loggedMobile) {
      return wishlistState.filter(w => w.user_mobile === loggedMobile).map(w => w.car_id);
    }
    return getDB('mg_wishlist', []);
  },

  toggleWishlist: (id) => {
    const loggedMobile = localStorage.getItem('mg_current_user_mobile') || '';
    if (!loggedMobile) {
      const accountBtn = document.getElementById('nav-account-btn');
      if (accountBtn) {
        accountBtn.click();
      } else {
        window.location.href = 'login.html';
      }
      return null;
    }

    id = parseInt(id);

    if (isBackendConnected) {
      const result = requestSync('POST', 'wishlist/toggle', {
        user_mobile: loggedMobile,
        car_id: id
      });
      if (result && result.status === 'success') {
        // Mutate local state instead of doing a full DB fetch
        if (result.added) {
          wishlistState.push({ user_mobile: loggedMobile, car_id: id });
        } else {
          wishlistState = wishlistState.filter(w => !(w.user_mobile === loggedMobile && w.car_id === id));
        }
        return result.added;
      }
    }

    // Fallback
    let wishlist = getDB('mg_wishlist', []);
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(x => x !== id);
      saveDB('mg_wishlist', wishlist);
      return false;
    } else {
      wishlist.push(id);
      saveDB('mg_wishlist', wishlist);
      return true;
    }
  },

  isWishlisted: (id) => {
    id = parseInt(id);
    return db.getWishlist().includes(id);
  },

  activateSubscription: (userMobile) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'subscription/activate', { user_mobile: userMobile });
      if (result && result.status === 'success') {
        // Refresh subscriptions cache
        const res = requestSync('GET', 'init');
        if (res && res.status === 'success') {
          subscriptionsState = res.subscriptions;
        }
        return;
      }
    }

    // Fallback
    localStorage.setItem('mg_sub_status_' + userMobile, 'active');
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 30);
    localStorage.setItem('mg_sub_expiry_' + userMobile, expiry.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }));
  },

  cancelSubscription: (userMobile) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'subscription/cancel', { user_mobile: userMobile });
      if (result && result.status === 'success') {
        // Refresh subscriptions cache
        const res = requestSync('GET', 'init');
        if (res && res.status === 'success') {
          subscriptionsState = res.subscriptions;
        }
        return;
      }
    }

    // Fallback
    localStorage.setItem('mg_sub_status_' + userMobile, 'inactive');
    localStorage.removeItem('mg_sub_expiry_' + userMobile);
  },

  getSubscriptionDetails: (userMobile) => {
    if (isBackendConnected) {
      const sub = subscriptionsState.find(s => s.user_mobile === userMobile);
      if (sub) {
        return { status: sub.status, expiry: sub.expiry };
      }
      return { status: 'none', expiry: null };
    }

    // Fallback
    const status = localStorage.getItem('mg_sub_status_' + userMobile) || 'none';
    const expiry = localStorage.getItem('mg_sub_expiry_' + userMobile) || null;
    return { status, expiry };
  },

  addLead: (lead) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'leads', lead);
      if (result && result.status === 'success') {
        leadsState.unshift(result.lead);
        // Refresh customers as adding a lead updates customers table
        const res = requestSync('GET', 'init');
        if (res && res.status === 'success') {
          customersState = res.customers;
        }
        return;
      }
    }

    // Fallback
    const leads = getDB('mg_leads', DEFAULT_LEADS);
    leads.unshift(lead);
    saveDB('mg_leads', leads);
    leadsState = leads;
  },

  // Missing Write Operations Added for Admin Console Synchronization
  toggleVerifyCar: (id, verified) => {
    id = parseInt(id);
    if (isBackendConnected) {
      const result = requestSync('POST', 'cars/verify', { car_id: id, verified: verified ? 1 : 0 });
      if (result && result.status === 'success') {
        const car = carsState.find(c => c.id === id);
        if (car) car.verified = verified;
        return true;
      }
    }

    // Fallback
    const userCars = getDB('mg_user_cars', []);
    const idx = userCars.findIndex(c => c.id === id);
    if (idx !== -1) {
      userCars[idx].verified = verified;
      saveDB('mg_user_cars', userCars);
      const car = carsState.find(c => c.id === id);
      if (car) car.verified = verified;
      return true;
    }
    return false;
  },

  markSold: (id, mobile) => {
    id = parseInt(id);
    if (isBackendConnected) {
      const result = requestSync('POST', 'cars/sold', { car_id: id, mobile: mobile });
      if (result && result.status === 'success') {
        const car = carsState.find(c => c.id === id);
        if (car) {
          car.is_sold = 1;
          car.sold_at = new Date().toISOString();
        }
        return true;
      }
    }

    // Fallback
    const userCars = getDB('mg_user_cars', []);
    const idx = userCars.findIndex(c => c.id === id);
    if (idx !== -1) {
      userCars[idx].is_sold = 1;
      userCars[idx].sold_at = new Date().toISOString();
      saveDB('mg_user_cars', userCars);
      const car = carsState.find(c => c.id === id);
      if (car) {
        car.is_sold = 1;
        car.sold_at = new Date().toISOString();
      }
      return true;
    }
    return false;
  },

  resolveEnquiry: (customerName) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'enquiries/resolve', { name: customerName });
      if (result && result.status === 'success') {
        const enq = enquiriesState.find(e => e.name === customerName);
        if (enq) enq.status = 'replied';
        return true;
      }
    }

    // Fallback
    const enquiries = getDB('mg_enquiries', DEFAULT_ENQUIRIES);
    const idx = enquiries.findIndex(e => e.name === customerName);
    if (idx !== -1) {
      enquiries[idx].status = 'replied';
      saveDB('mg_enquiries', enquiries);
      const enq = enquiriesState.find(e => e.name === customerName);
      if (enq) enq.status = 'replied';
      return true;
    }
    return false;
  },

  addStaff: (staffMember) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'staff', staffMember);
      if (result && result.status === 'success') {
        staffState.push(result.staff);
        return result.staff;
      }
    }

    // Fallback
    const staff = getDB('mg_staff', DEFAULT_STAFF);
    staff.push(staffMember);
    saveDB('mg_staff', staff);
    staffState.push(staffMember);
    return staffMember;
  },

  updateProfile: (profileData) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'auth/profile/update', profileData);
      return result && result.status === 'success';
    }
    return true;
  },

  updateDealer: (dealerId, dealerData) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'admin/modify-dealer', { id: dealerId, ...dealerData });
      if (result && result.status === 'success') {
        const idx = dealersState.findIndex(d => d.id === dealerId);
        if (idx !== -1) {
          const oldMobile = dealersState[idx].mobile;
          dealersState[idx] = { ...dealersState[idx], ...dealerData };
          // If mobile changed, update listed_by in local carsState to keep UI in sync
          if (dealerData.mobile && dealerData.mobile !== oldMobile) {
            carsState.forEach(car => {
              if (car.listed_by === oldMobile || car.listed_by === '+91' + oldMobile) {
                car.listed_by = dealerData.mobile;
              }
            });
          }
        }
        return true;
      }
      return false;
    }
    // Fallback mode
    const dealers = getDB('mg_dealers', []);
    const idx = dealers.findIndex(d => d.id === dealerId);
    if (idx !== -1) {
      const oldMobile = dealers[idx].mobile;
      dealers[idx] = { ...dealers[idx], ...dealerData };
      saveDB('mg_dealers', dealers);
      dealersState = dealers;
      if (dealerData.mobile && dealerData.mobile !== oldMobile) {
        carsState.forEach(car => {
          if (car.listed_by === oldMobile || car.listed_by === '+91' + oldMobile) {
            car.listed_by = dealerData.mobile;
          }
        });
      }
      return true;
    }
    return false;
  },

  getProfile: (mobile, type) => {
    if (isBackendConnected) {
      const result = requestSync('POST', 'auth/profile/get', { mobile, type });
      if (result && result.status === 'success') {
        return result.user;
      }
    }
    return null;
  }
};

// Expose globally
window.mgDB = db;

// --- AutoCrest V2 Card ---
const autocrestV2CSS = `
  .autocrest-card {
    background: #FFFFFF;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    position: relative;
    border: 1px solid #E5E7EB;
    overflow: hidden;
  }
  .autocrest-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
  .ac-img-wrap {
    position: relative;
    height: 210px;
    background: #F8FAFC;
    overflow: hidden;
  }
  .ac-img-wrap img { width: 100%; height: 100%; object-fit: contain; }
  
  .ac-img-wrap .carousel-btn {
    opacity: 0;
    transition: opacity 0.2s;
  }
  .ac-img-wrap:hover .carousel-btn {
    opacity: 1;
  }
  @media (max-width: 768px) {
    .ac-img-wrap .carousel-btn {
      opacity: 1 !important;
    }
  }
  
  .ac-curve {
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    line-height: 0;
  }
  
  .ac-body {
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
  }
  
  .ac-title {
    font-family: 'Inter', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #0D1321;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .ac-subtitle {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #6B7280;
  }
  
  .ac-price {
    font-size: 20px;
    font-weight: 800;
    color: #0D1321;
    margin: 4px 0 8px 0;
  }
  .ac-price span { color: #FF6A00; }
  
  .ac-features {
    display: flex;
    flex-wrap: nowrap;
    gap: 4px;
    margin-bottom: 8px;
    overflow: hidden;
  }
  
  .ac-pill {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border: 1px solid #E5E7EB;
    border-radius: 20px;
    font-size: 11px;
    color: #1A1F2B;
    font-weight: 600;
    background: #FFFFFF;
    white-space: nowrap;
  }
  
  .ac-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: auto;
  }
  
  .ac-btn-save, .ac-btn-view {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 8px;
    border-radius: 6px;
    font-weight: 700;
    font-size: 13px;
    cursor: pointer;
    transition: 0.2s;
  }
  
  .ac-btn-save {
    border: 1.5px solid #FF6A00;
    background: transparent;
    color: #1A1F2B;
  }
  .ac-btn-save:hover { background: #fff3ec; }
  
  .ac-btn-view {
    border: none;
    background: #0D1321;
    color: #FFFFFF;
  }
  .ac-btn-view:hover { background: #1a2235; }
`;
const styleEl = document.createElement("style");
styleEl.innerHTML = autocrestV2CSS;
document.head.appendChild(styleEl);

window.generateCarCardHTML = function(c, isSaved) {
  let imgs = [];
  if (c.images && Array.isArray(c.images) && c.images.length > 0) imgs = c.images;
  else if (c.image) imgs = [c.image];
  let hasImgs = imgs.length > 0;
  
  let isPrivate = c.user_type === 'private' || c.user_type === 'individual';
  if (!isPrivate && c.user_type === undefined && c.listed_by) {
    if (typeof mgDB !== 'undefined' && typeof mgDB.getDealers === 'function') {
      const dealers = mgDB.getDealers();
      const bareListedBy = String(c.listed_by).replace(/[\s\-\+]/g, '').replace(/^91(\d{10})$/, '$1');
      const isDealer = dealers.some(d => String(d.mobile).replace(/[\s\-\+]/g, '').replace(/^91(\d{10})$/, '$1') === bareListedBy);
      if (!isDealer) isPrivate = true;
    }
  }

  const savedIconFilled = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#FF6A00" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  const savedIconOutline = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  
  let imgStr = JSON.stringify(imgs).replace(/"/g, '&quot;');
  
  return `
    <div class="autocrest-card" onclick="window.handleCardClick(event, ${c.id})">
      <div class="ac-img-wrap" style="touch-action: pan-y;" ontouchstart="if(window.cardTouchStart) window.cardTouchStart(event)" ontouchmove="if(window.cardTouchMove) window.cardTouchMove(event)" ontouchend="if(window.cardTouchEnd) window.cardTouchEnd(event, ${c.id}, '${imgStr}')">
        <img src="${hasImgs ? imgs[0] : 'blue_car.png'}" id="card-img-${c.id}" loading="eager" decoding="async" onerror="this.onerror=null; this.src='blue_car.png';" />
        <span style="font-size:60px; display:none; align-items:center; justify-content:center; height:100%;">${c.emoji || '🚗'}</span>
        <div style="position:absolute; top:12px; left:12px; display:flex; flex-direction:column; gap:6px; z-index:5;">
          ${c.verified ? '<div style="background:#F59E0B; color:#fff; font-size:11px; font-weight:700; padding:4px 8px; border-radius:4px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">Featured</div>' : ''}
          ${isPrivate ? '<div style="background:#10B981; color:#fff; font-size:11px; font-weight:700; padding:4px 8px; border-radius:4px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">Direct Owner Car</div>' : ''}
        </div>
        
        ${imgs.length > 1 ? `
          <div class="carousel-btn btn-prev" onclick="event.stopPropagation(); if(window.nextCardImg) nextCardImg(event, ${c.id}, -1, '${imgStr}')" style="position:absolute; left:0; top:50%; transform:translateY(-50%); background:rgba(0,0,0,0.4); color:white; padding:8px 4px; border-radius:0 4px 4px 0; cursor:pointer; z-index:10; font-size:14px; user-select:none;">❮</div>
          <div class="carousel-btn btn-next" onclick="event.stopPropagation(); if(window.nextCardImg) nextCardImg(event, ${c.id}, 1, '${imgStr}')" style="position:absolute; right:0; top:50%; transform:translateY(-50%); background:rgba(0,0,0,0.4); color:white; padding:8px 4px; border-radius:4px 0 0 4px; cursor:pointer; z-index:10; font-size:14px; user-select:none;">❯</div>
        ` : ''}
        
        <div class="ac-curve">
          <svg viewBox="0 0 1440 160" preserveAspectRatio="none" style="width:100%; height:36px; display:block; margin-bottom: -1px;">
            <path fill="#ffffff" d="M0,80 C400,160 1040,0 1440,80 L1440,160 L0,160 Z"></path>
            <path fill="none" stroke="#FF6A00" stroke-width="12" d="M0,80 C400,160 1040,0 1440,80"></path>
          </svg>
        </div>
      </div>
      
      <div class="ac-body">
        <div class="ac-title">${c.name}</div>
        <div class="ac-subtitle">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          ${c.year} &nbsp;|&nbsp; 
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          ${c.km} km
        </div>
        
        <div class="ac-price">
          <span>₹${c.price}</span> Lakh
        </div>
        
        <div class="ac-features">
          <div class="ac-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22v-8"></path><path d="M7 22v-8"></path><path d="M11 22v-8"></path><path d="M15 22v-8"></path><path d="M19 22v-8"></path><rect x="3" y="3" width="18" height="11" rx="2"></rect><circle cx="8" cy="8" r="1"></circle><circle cx="16" cy="8" r="1"></circle></svg>
            ${c.fuel}
          </div>
          <div class="ac-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><line x1="12" y1="15" x2="12" y2="21"></line><line x1="12" y1="3" x2="12" y2="9"></line><line x1="15" y1="12" x2="21" y2="12"></line><line x1="3" y1="12" x2="9" y2="12"></line></svg>
            ${c.trans}
          </div>
          <div class="ac-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            ${c.city || 'Vadodara'}
          </div>
        </div>
        
        <div class="ac-actions">
          <button class="ac-btn-save" onclick="event.stopPropagation(); toggleSave(${c.id}, this)">
            ${isSaved ? savedIconFilled + ' <span class="ac-btn-text">Saved</span>' : savedIconOutline + ' <span class="ac-btn-text">Save</span>'}
          </button>
          <button class="ac-btn-view" onclick="event.stopPropagation(); window.location='car-detail.html?id=${c.id}'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            VIEW
          </button>
        </div>
      </div>
    </div>
  `;
};

window.toggleSave = function(id, btn) {
  if (typeof mgDB !== 'undefined' && typeof mgDB.toggleWishlist === 'function') {
    const added = mgDB.toggleWishlist(id);
    
    // Update all instances of the button for this car
    document.querySelectorAll(`.autocrest-card button[onclick*='toggleSave(${id},']`).forEach(el => {
      if (added) {
        el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#FF6A00" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg> <span class="ac-btn-text">Saved</span>`;
      } else {
        el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6A00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg> <span class="ac-btn-text">Save</span>`;
      }
    });
    
    if (typeof showToast === 'function') {
      showToast(added ? '❤️ Car saved to your wishlist!' : '💔 Car removed from wishlist');
    }
    
    // Refresh wishlist in dashboard if it exists
    if (typeof renderWishlist === 'function') {
      // Need a slight delay if relying on global DB
      setTimeout(renderWishlist, 100);
      if (typeof renderStats === 'function') setTimeout(renderStats, 100);
    }
  }
};

window.nextCardImg = function(e, carId, dir, imgStr) {
  if (e) e.stopPropagation();
  try {
    let imgs = JSON.parse(imgStr.replace(/&quot;/g, '"'));
    if (!imgs || imgs.length <= 1) return;
    
    let imgEl = document.getElementById('card-img-' + carId);
    if (!imgEl) return;
    
    let currentSrc = imgEl.getAttribute('src');
    let idx = imgs.indexOf(currentSrc);
    if (idx === -1) idx = 0;
    
    let nextIdx = idx + dir;
    if (nextIdx >= imgs.length) nextIdx = 0;
    if (nextIdx < 0) nextIdx = imgs.length - 1;
    
    imgEl.setAttribute('src', imgs[nextIdx]);
  } catch (err) {
    console.error('Error switching card image', err);
  }
};

window.handleCardClick = function(e, carId) {
  if (window.cardDidSwipe) {
    window.cardDidSwipe = false;
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  window.location = 'car-detail.html?id=' + carId;
};

window.cardSwipeStartX = 0;
window.cardSwipeStartY = 0;
window.cardDidSwipe = false;

window.cardTouchStart = function(e) {
  window.cardDidSwipe = false;
  if (e.touches && e.touches.length > 0) {
    window.cardSwipeStartX = e.touches[0].clientX;
    window.cardSwipeStartY = e.touches[0].clientY;
  }
};

window.cardTouchMove = function(e) {
  if (e.touches && e.touches.length > 0) {
    let diffX = Math.abs(e.touches[0].clientX - window.cardSwipeStartX);
    let diffY = Math.abs(e.touches[0].clientY - window.cardSwipeStartY);
    if (diffX > 15 || diffY > 15) {
      window.cardDidSwipe = true;
    }
  }
};

window.cardTouchEnd = function(e, carId, imgStr) {
  if (e.changedTouches && e.changedTouches.length > 0) {
    let endX = e.changedTouches[0].clientX;
    let endY = e.changedTouches[0].clientY;
    let diffX = endX - window.cardSwipeStartX;
    let diffY = endY - window.cardSwipeStartY;
    
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      e.stopPropagation();
      let dir = diffX < 0 ? 1 : -1;
      if (window.nextCardImg) window.nextCardImg(null, carId, dir, imgStr);
    }
  }
};

// --- Cookie Consent Banner ---
(function() {
  function initCookieBanner() {
    if (localStorage.getItem('mg_cookie_consent')) return;

    // Create style element
    const style = document.createElement('style');
    style.innerHTML = `
      .mg-cookie-banner {
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translate(-50%, 40px);
        width: calc(100% - 48px);
        max-width: 600px;
        background: rgba(15, 23, 42, 0.95);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        padding: 20px 24px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 100000;
        display: flex;
        flex-direction: column;
        gap: 16px;
        opacity: 0;
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        color: #F1F5F9;
      }
      .mg-cookie-banner.show {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .mg-cookie-content {
        font-size: 14px;
        line-height: 1.5;
        margin: 0;
      }
      .mg-cookie-content a {
        color: #FF7A00;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.2s;
      }
      .mg-cookie-content a:hover {
        color: #FF9E40;
        text-decoration: underline;
      }
      .mg-cookie-actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
      }
      .mg-cookie-btn {
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 600;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        border: none;
      }
      .mg-cookie-btn-accept {
        background: #FF7A00;
        color: #FFFFFF;
      }
      .mg-cookie-btn-accept:hover {
        background: #FF9E40;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(255, 122, 0, 0.2);
      }
      .mg-cookie-btn-reject {
        background: transparent;
        color: #94A3B8;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .mg-cookie-btn-reject:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #F1F5F9;
        border-color: rgba(255, 255, 255, 0.2);
      }
      @media (min-width: 640px) {
        .mg-cookie-banner {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          gap: 24px;
        }
        .mg-cookie-content {
          flex: 1;
        }
        .mg-cookie-actions {
          flex-shrink: 0;
        }
      }
      @media (max-width: 639px) {
        .mg-cookie-banner {
          bottom: 80px !important;
          left: 12px !important;
          right: 12px !important;
          width: calc(100% - 24px) !important;
          max-width: calc(100% - 24px) !important;
          transform: translateY(150%) !important;
          border-radius: 16px !important;
          padding: 20px 16px !important;
          box-sizing: border-box !important;
        }
        .mg-cookie-banner.show {
          transform: translateY(0) !important;
        }
        .mg-cookie-actions {
          width: 100% !important;
          display: flex !important;
          gap: 8px !important;
        }
        .mg-cookie-btn {
          flex: 1 !important;
          text-align: center !important;
          padding: 10px 12px !important;
        }
      }
    `;
    document.head.appendChild(style);

    // Create banner markup
    const banner = document.createElement('div');
    banner.className = 'mg-cookie-banner';
    banner.innerHTML = `
      <p class="mg-cookie-content">
        🍪 We use cookies to improve your experience on our platform. By accepting, you consent to our use of cookies and agree to our <a href="privacy-policy.html" target="_blank">Privacy Policy</a>.
      </p>
      <div class="mg-cookie-actions">
        <button class="mg-cookie-btn mg-cookie-btn-reject" id="mgCookieReject">Reject</button>
        <button class="mg-cookie-btn mg-cookie-btn-accept" id="mgCookieAccept">Accept</button>
      </div>
    `;

    document.body.appendChild(banner);

    // Trigger enter transition
    setTimeout(() => {
      banner.classList.add('show');
    }, 100);

    // Bind action events
    document.getElementById('mgCookieAccept').addEventListener('click', () => {
      localStorage.setItem('mg_cookie_consent', 'accepted');
      dismissBanner();
    });
    document.getElementById('mgCookieReject').addEventListener('click', () => {
      localStorage.setItem('mg_cookie_consent', 'rejected');
      dismissBanner();
    });

    function dismissBanner() {
      banner.classList.remove('show');
      setTimeout(() => {
        banner.remove();
      }, 400);
    }
  }

  // Safe initiation on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieBanner);
  } else {
    initCookieBanner();
  }
})();


