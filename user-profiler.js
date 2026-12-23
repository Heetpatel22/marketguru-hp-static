// user-profiler.js
// Handles advanced anonymous session profiling, fatigue tracking, and deep behavior analytics

const Profiler = {
    init: function() {
        if (!localStorage.getItem('mg_session_id')) {
            localStorage.setItem('mg_session_id', 'sess_' + Math.random().toString(36).substr(2, 9));
        }
        if (!localStorage.getItem('mg_preferences')) {
            localStorage.setItem('mg_preferences', JSON.stringify({
                interactions: 0,
                brands: {}, 
                models: {},
                body_type: {}, 
                fuel: {}, 
                trans: {}, 
                budget_ranges: {},
                viewed_dealers: {},
                searched_keywords: [],
                history: [], // recently viewed car IDs (for 'Recently Viewed' section)
                impression_history: {} // tracks how many times a car appeared in feed without click
            }));
        }
    },

    // Call this when a listing is rendered in the feed (for impression fatigue)
    trackImpression: function(carId) {
        if (!carId) return;
        let prefs = this._getPrefs();
        if (!prefs) return;

        // Reset impression counter if they click it (handled in trackView)
        // Increment impression count
        prefs.impression_history[carId] = (prefs.impression_history[carId] || 0) + 1;
        this._savePrefs(prefs);
    },

    // Call this when user views a car detail, clicks contact, or wishlists
    trackView: function(car, interactionType = 'view') {
        if (!car) return;
        let prefs = this._getPrefs();
        if (!prefs) return;
        
        // Weightings: basic view = 1, wishlist/compare = 5, contact = 20
        let weight = 1;
        if (interactionType === 'wishlist' || interactionType === 'compare') weight = 5;
        if (interactionType === 'contact') weight = 20;

        prefs.interactions += weight;
        
        // Update weights
        let brand = car.brand || (car.name ? car.name.split(' ')[0] : 'Unknown');
        prefs.brands[brand] = (prefs.brands[brand] || 0) + weight;
        
        if (car.model) prefs.models[car.model] = (prefs.models[car.model] || 0) + weight;
        if (car.body_type) prefs.body_type[car.body_type] = (prefs.body_type[car.body_type] || 0) + weight;
        if (car.fuel) prefs.fuel[car.fuel] = (prefs.fuel[car.fuel] || 0) + weight;
        if (car.trans) prefs.trans[car.trans] = (prefs.trans[car.trans] || 0) + weight;
        
        // Track Budget
        let price = parseFloat(car.priceN || car.price || 0);
        if (price > 0) {
            let bucket = this._getBudgetBucket(price);
            prefs.budget_ranges[bucket] = (prefs.budget_ranges[bucket] || 0) + weight;
        }

        if (car.dealer_id) {
            prefs.viewed_dealers[car.dealer_id] = (prefs.viewed_dealers[car.dealer_id] || 0) + weight;
        }
        
        // Update history
        if (car.id) {
            // Remove from history if exists to push it to the top
            prefs.history = prefs.history.filter(id => id !== car.id);
            prefs.history.unshift(car.id);
            if (prefs.history.length > 30) prefs.history.pop();
            
            // Reset impression fatigue because they interacted with it
            prefs.impression_history[car.id] = 0; 
        }

        this._savePrefs(prefs);
    },

    trackSearch: function(keyword) {
        if (!keyword) return;
        let prefs = this._getPrefs();
        if (!prefs) return;

        keyword = keyword.toLowerCase().trim();
        if (!prefs.searched_keywords.includes(keyword)) {
            prefs.searched_keywords.unshift(keyword);
            if (prefs.searched_keywords.length > 10) prefs.searched_keywords.pop();
        }
        this._savePrefs(prefs);
    },

    getTopPreferences: function() {
        let prefs = this._getPrefs();
        if (!prefs || prefs.interactions < 10) return null; // Wait for enough data

        const getTopN = (obj, n) => {
            return Object.keys(obj)
                .sort((a,b) => obj[b] - obj[a])
                .slice(0, n);
        };
        
        return {
            top_brands: getTopN(prefs.brands, 3),
            top_models: getTopN(prefs.models, 3),
            preferred_body_type: getTopN(prefs.body_type, 1)[0] || null,
            preferred_fuel: getTopN(prefs.fuel, 1)[0] || null,
            preferred_trans: getTopN(prefs.trans, 1)[0] || null,
            preferred_budget: getTopN(prefs.budget_ranges, 2)
        };
    },

    getFeedContext: function() {
        let prefs = this._getPrefs() || { history: [], impression_history: {} };
        
        // Request GPS location (async, so this might use cached or fallback to IP on backend)
        let lat = localStorage.getItem('mg_gps_lat');
        let lon = localStorage.getItem('mg_gps_lon');

        return {
            session_id: localStorage.getItem('mg_session_id'),
            lat: lat ? parseFloat(lat) : null,
            lon: lon ? parseFloat(lon) : null,
            city: localStorage.getItem('mg_current_user_city') || null,
            preferences: this.getTopPreferences(),
            history: prefs.history,
            impression_history: prefs.impression_history
        };
    },

    _getBudgetBucket: function(price) {
        if (price < 300000) return "0-3L";
        if (price < 500000) return "3L-5L";
        if (price < 800000) return "5L-8L";
        if (price < 1200000) return "8L-12L";
        if (price < 2000000) return "12L-20L";
        return "20L+";
    },

    _getPrefs: function() {
        try {
            return JSON.parse(localStorage.getItem('mg_preferences'));
        } catch (e) {
            this.init();
            return JSON.parse(localStorage.getItem('mg_preferences'));
        }
    },

    _savePrefs: function(prefs) {
        localStorage.setItem('mg_preferences', JSON.stringify(prefs));
    }
};

// Request GPS on init
if ("geolocation" in navigator && !localStorage.getItem('mg_gps_lat')) {
    navigator.geolocation.getCurrentPosition(function(position) {
        localStorage.setItem('mg_gps_lat', position.coords.latitude);
        localStorage.setItem('mg_gps_lon', position.coords.longitude);
    }, function(err) {
        console.warn("GPS Denied or Unavailable", err);
    });
}

// Initialize on page load
Profiler.init();

window.Profiler = Profiler;
