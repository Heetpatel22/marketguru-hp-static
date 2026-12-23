(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
  }
  if (window.caches) {
    caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
  }

  const API_ORIGIN = "https://api.carthi.in";
  const origFetch = window.fetch.bind(window);
  const cache = {};

  async function loadJson(file) {
    if (!cache[file]) {
      cache[file] = origFetch("/data/" + file).then((r) => r.json());
    }
    return cache[file];
  }

  function jsonResponse(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  }

  function parseFormBody(body) {
    if (!body) return {};
    if (typeof body === "string") {
      return Object.fromEntries(new URLSearchParams(body).entries());
    }
    if (body instanceof URLSearchParams) {
      return Object.fromEntries(body.entries());
    }
    return {};
  }

  async function handleApi(urlStr, init) {
    const u = new URL(urlStr);
    const path = u.pathname;
    const qp = u.searchParams;

    if (path === "/api/Common/companydata") {
      return jsonResponse(await loadJson("companydata.json"));
    }
    if (path === "/api/Bannermaster/AllClientBanner") {
      return jsonResponse(await loadJson("banners.json"));
    }
    if (path === "/api/Common/statenamedata") {
      return jsonResponse(await loadJson("states.json"));
    }
    if (path === "/api/Common/Fueldata") {
      return jsonResponse(await loadJson("fuel.json"));
    }
    if (path === "/api/Common/Geardata") {
      return jsonResponse(await loadJson("gear.json"));
    }
    if (path === "/api/Common/Featuresdata") {
      return jsonResponse(await loadJson("features.json"));
    }
    if (path === "/api/Common/Vehiclenamedata") {
      return jsonResponse(await loadJson("vehicles.json"));
    }

    if (path === "/api/Common/citynamedata") {
      const cars = await loadJson("cars.json");
      const seen = new Set();
      const cities = [];
      for (const c of cars) {
        const city = (c.nCity || "").trim();
        if (city && !seen.has(city.toLowerCase())) {
          seen.add(city.toLowerCase());
          cities.push({ Value: city, Text: city });
        }
      }
      cities.sort((a, b) => a.Text.localeCompare(b.Text));
      return jsonResponse({ Success: true, Data: cities });
    }

    if (path.startsWith("/api/Common/activemodel/")) {
      const compId = decodeURIComponent(path.split("/").pop() || "").toLowerCase();
      const companies = await loadJson("companydata.json");
      const compObj = (companies.Data || []).find(
        (x) => String(x.Value).toLowerCase() === compId || String(x.Text).toLowerCase() === compId
      );
      const compName = compObj ? String(compObj.Text).toLowerCase() : compId;
      const cars = await loadJson("cars.json");
      const seen = new Set();
      const models = [];
      for (const c of cars) {
        if (!compName || String(c.companyid || "").toLowerCase() === compName) {
          const m = (c.carmodelid || "").trim();
          if (m && !seen.has(m.toLowerCase())) {
            seen.add(m.toLowerCase());
            models.push({ Value: m, Text: m });
          }
        }
      }
      models.sort((a, b) => a.Text.localeCompare(b.Text));
      return jsonResponse({ Success: true, Data: models });
    }

    if (path === "/api/Carmaster/GetRandomly2Car_cars") {
      const cars = await loadJson("cars.json");
      const page = Math.max(1, parseInt(qp.get("Pageindex") || "1", 10));
      const pageSize = 12;
      const start = (page - 1) * pageSize;
      const slice = cars.slice(start, start + pageSize);
      return jsonResponse({
        Success: slice.length > 0,
        Message: slice.length > 0 ? "Success" : "No more cars",
        Data: slice,
      });
    }

    if (path === "/api/Carmaster/GetDetailsofcarsbySCCM_data") {
      const cars = await loadJson("cars.json");
      const companies = await loadJson("companydata.json");
      const fuels = await loadJson("fuel.json");
      const gears = await loadJson("gear.json");
      const p = parseFormBody(init && init.body);

      const page = Math.max(1, parseInt(p.pageindex || "1", 10));
      const pageSize = 12;

      const lookupText = (list, val) => {
        if (!val) return "";
        const found = (list.Data || []).find((x) => String(x.Value) === String(val));
        return found ? String(found.Text) : String(val);
      };

      const compFilter = lookupText(companies, p.companyid).toLowerCase();
      const modelFilter = (p.carmodelid || "").toLowerCase();
      const fuelFilter = lookupText(fuels, p.fueltypeid).toLowerCase();
      const gearFilter = lookupText(gears, p.Gearid).toLowerCase();
      const cityFilter = (p.nCity || "").toLowerCase();
      const lowP = Number(p.lowerprice || 0);
      const highP = Number(p.upperprice || 1e9);
      const lowKm = Number(p.kmbelow || 0);
      const highKm = Number(p.kmupper || 1e9);
      const yStart = Number(p.modelyearstart || 1990);
      const yEnd = Number(p.modelyear || 2030);

      const filtered = cars.filter((c) => {
        if (compFilter && String(c.companyid || "").toLowerCase() !== compFilter) return false;
        if (modelFilter && !String(c.carmodelid || "").toLowerCase().includes(modelFilter)) return false;
        if (fuelFilter && String(c.fueltypeid || "").toLowerCase() !== fuelFilter) return false;
        if (gearFilter && String(c.gear || "").toLowerCase() !== gearFilter) return false;
        if (cityFilter && String(c.nCity || "").toLowerCase() !== cityFilter) return false;
        const price = Number(c.nSaleprice || 0);
        if (price < lowP || price > highP) return false;
        const km = Number(c.km || 0);
        if (km < lowKm || km > highKm) return false;
        const yr = Number(c.modelyear || 2020);
        if (yr < yStart || yr > yEnd) return false;
        return true;
      });

      const start = (page - 1) * pageSize;
      const slice = filtered.slice(start, start + pageSize);
      return jsonResponse({
        Success: slice.length > 0,
        Message: slice.length > 0 ? "Success" : "Data not available",
        Data: slice,
      });
    }

    if (path === "/api/Carmaster/GetdetailsofCarsbyRandomid") {
      const rand = qp.get("Randomno") || "";
      const cars = await loadJson("cars.json");
      const found = cars.find((c) => c.Rand === rand || String(c.carid) === rand);
      if (!found) {
        return jsonResponse({ Success: false, Message: "Not found", Data: {} });
      }
      const enriched = {
        ...found,
        dealerprofilelist:
          Array.isArray(found.dealerprofilelist) && found.dealerprofilelist.length > 0
            ? found.dealerprofilelist
            : [
                {
                  Firmname: found.Firmname || found.nDealerfirmname || "Carthi Dealer",
                  Mobileno: found.Mobileno || "+91 9227030193",
                  Address: found.nAddress || found.nCity || "India",
                },
              ],
      };
      return jsonResponse({ Success: true, Message: "", Data: enriched });
    }

    if (path === "/api/BrandingProfile/getDealerFirmname") {
      return jsonResponse({
        Success: true,
        Data: [{ Value: "MarketguruHP", Text: "MarketguruHP" }],
      });
    }

    return jsonResponse({ Success: true, Message: "OK", Data: [] });
  }

  window.fetch = function (input, init) {
    const urlStr = typeof input === "string" ? input : input && input.url;
    if (urlStr && urlStr.startsWith(API_ORIGIN)) {
      return handleApi(urlStr, init);
    }
    return origFetch(input, init);
  };

  // Also intercept XMLHttpRequest (used by axios) for API_ORIGIN
  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this._shimUrl = typeof url === "string" && url.startsWith(API_ORIGIN) ? url : null;
    this._shimMethod = method;
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    if (this._shimUrl) {
      handleApi(this._shimUrl, { method: this._shimMethod, body })
        .then((res) => res.text())
        .then((text) => {
          const parsed = this.responseType === "json" ? JSON.parse(text) : text;
          Object.defineProperty(this, "readyState", { value: 4, configurable: true });
          Object.defineProperty(this, "status", { value: 200, configurable: true });
          Object.defineProperty(this, "statusText", { value: "OK", configurable: true });
          Object.defineProperty(this, "responseText", { value: text, configurable: true });
          Object.defineProperty(this, "response", { value: parsed, configurable: true });
          this.getAllResponseHeaders = () => "content-type: application/json\r\n";
          this.getResponseHeader = (h) => (h.toLowerCase() === "content-type" ? "application/json" : null);
          if (typeof this.onreadystatechange === "function") this.onreadystatechange();
          if (typeof this.onload === "function") this.onload();
          this.dispatchEvent(new Event("load"));
          this.dispatchEvent(new Event("loadend"));
        });
      return;
    }
    return origSend.apply(this, arguments);
  };
  // Global steady-image fallback: prevent any broken image icons
  window.addEventListener(
    "error",
    function (e) {
      const el = e.target;
      if (el && el.tagName === "IMG" && !el.dataset.mgFallback) {
        el.dataset.mgFallback = "1";
        el.src = "/assets/newlogo-CyJESHzb.png";
      }
    },
    true
  );
})();

