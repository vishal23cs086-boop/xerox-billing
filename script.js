// script.js
let currentUser = null;
let subtotal = 0;
let gstTotal = 0;
let currentCategory = "xerox";
let billItems = [];
let currentInvoiceNo = "";
let currentDateStr = "";

// Branch Data Configurations
const branchData = {
  branch1: {
    name: "SRI SATHYA XEROX",
    tagline: "XEROX - STATIONERY & GOVT. APPROVED E-SEVA",
    address: "9/4, Metha Layout Road, Coimbatore - 641 004",
    phones: "95667 50356, 93842 67497, 97914 46895",
    email: "srisathyaxerox01@gmail.com",
    gstin: "33BMQPN0425H2Z3"
  },
  branch2: {
    name: "SRI SATHYA XEROX",
    tagline: "XEROX - STATIONERY & GOVT. APPROVED E-SEVA",
    address: "23A, Kuchinaidu Layout, Masakalipalayam Road, Peelamedu, Coimbatore - 641 004",
    phones: "0422 - 4774419, 94878 52522, 97914 46895, 90251 51228",
    email: "srisathyaxerox02@gmail.com",
    gstin: "33BMQPN0425H2Z3"
  }
};

// Global Mobile Country Codes
const countryDialCodes = [
  { c: "IN", d: "91" }, { c: "US", d: "1" }, { c: "GB", d: "44" }, { c: "AE", d: "971" }, { c: "SA", d: "966" },
  { c: "AF", d: "93" }, { c: "AL", d: "355" }, { c: "DZ", d: "213" }, { c: "AD", d: "376" }, { c: "AO", d: "244" },
  { c: "AR", d: "54" }, { c: "AM", d: "374" }, { c: "AU", d: "61" }, { c: "AT", d: "43" }, { c: "AZ", d: "994" },
  { c: "BH", d: "973" }, { c: "BD", d: "880" }, { c: "BY", d: "375" }, { c: "BE", d: "32" }, { c: "BT", d: "975" },
  { c: "BO", d: "591" }, { c: "BA", d: "387" }, { c: "BR", d: "55" }, { c: "BG", d: "359" }, { c: "KH", d: "855" },
  { c: "CM", d: "237" }, { c: "CA", d: "1" }, { c: "CF", d: "236" }, { c: "TD", d: "235" }, { c: "CL", d: "56" },
  { c: "CN", d: "86" }, { c: "CO", d: "57" }, { c: "CR", d: "506" }, { c: "HR", d: "385" }, { c: "CU", d: "53" },
  { c: "CY", d: "357" }, { c: "CZ", d: "420" }, { c: "DK", d: "45" }, { c: "EG", d: "20" }, { c: "SV", d: "503" },
  { c: "EE", d: "372" }, { c: "ET", d: "251" }, { c: "FI", d: "358" }, { c: "FR", d: "33" }, { c: "GE", d: "995" },
  { c: "DE", d: "49" }, { c: "GH", d: "233" }, { c: "GR", d: "30" }, { c: "GT", d: "502" }, { c: "HT", d: "509" },
  { c: "HN", d: "504" }, { c: "HK", d: "852" }, { c: "HU", d: "36" }, { c: "IS", d: "354" }, { c: "ID", d: "62" },
  { c: "IR", d: "98" }, { c: "IQ", d: "964" }, { c: "IE", d: "353" }, { c: "IL", d: "972" }, { c: "IT", d: "39" },
  { c: "JM", d: "1876" }, { c: "JP", d: "81" }, { c: "JO", d: "962" }, { c: "KZ", d: "7" }, { c: "KE", d: "254" },
  { c: "KP", d: "850" }, { c: "KR", d: "82" }, { c: "KW", d: "965" }, { c: "LB", d: "961" }, { c: "LY", d: "218" },
  { c: "MY", d: "60" }, { c: "MV", d: "960" }, { c: "MT", d: "356" }, { c: "MX", d: "52" }, { c: "MC", d: "377" },
  { c: "MA", d: "212" }, { c: "MM", d: "95" }, { c: "NP", d: "977" }, { c: "NL", d: "31" }, { c: "NZ", d: "64" },
  { c: "NG", d: "234" }, { c: "NO", d: "47" }, { c: "OM", d: "968" }, { c: "PK", d: "92" }, { c: "PA", d: "507" },
  { c: "PY", d: "595" }, { c: "PE", d: "51" }, { c: "PH", d: "63" }, { c: "PL", d: "48" }, { c: "PT", d: "351" },
  { c: "QA", d: "974" }, { c: "RO", d: "40" }, { c: "RU", d: "7" }, { c: "SG", d: "65" }, { c: "ZA", d: "27" },
  { c: "ES", d: "34" }, { c: "LK", d: "94" }, { c: "SE", d: "46" }, { c: "CH", d: "41" }, { c: "TW", d: "886" },
  { c: "TH", d: "66" }, { c: "TR", d: "90" }, { c: "UA", d: "380" }, { c: "UY", d: "598" }, { c: "VE", d: "58" },
  { c: "VN", d: "84" }, { c: "YE", d: "967" }, { c: "ZM", d: "260" }, { c: "ZW", d: "263" }
];

// DEFAULT ITEMS
const items = {
  xerox: {
    "Xerox B/W A4 (Single Side)": 2,
    "Xerox B/W A4 (Back-to-Back)": 3,
    "Xerox Color A4": 10,
    "Xerox B/W A3": 10,
    "Xerox Color A3": 30,
    "Lamination (ID Card)": 20,
    "Lamination (A4)": 30,
    "Spiral Binding": 50,
    "Printout (Color)": 15
  },
  stationery: {
    "XO Pen": 10,
    "Fighter Flair": 10,
    "Flair Glow Pen": 10,
    "Flair Breeze": 20,
    "Joy Pen": 5,
    "Classmate Spin Pen": 10,
    "Yolo Pen": 10,
    "A4 Paper Rim (JK Copier)": 280,
    "Stapler (Small)": 40,
    "M Choki Rs.10 Stix (Jar)": 180,
    "Flair Mojo Pen": 5,
    "Flair Glass Gel Pen": 10,
    "Flair Liquid GT Pen Set": 100,
    "Flair Woody B.Pen": 10,
    "Flair Sunny Ball Pen (Pack)": 30,
    "Reynolds Racer Gel Blue": 10,
    "Reynolds Racer Gel Black": 10,
    "Reynolds Racer Gel Red": 10,
    "Reynolds Jetter Metallic FX Blue": 50,
    "Reynolds Jetter Aerosoft Blue": 30,
    "Reynolds 045 Fine Carbure Blue": 10,
    "Reynolds 045 Fine Carbure Black": 10,
    "Reynolds 045 Fine Carbure Red": 10,
    "Reynolds Correction Pen": 30,
    "Reynolds Glue Stick 6gm": 15,
    "Reynolds Glue Stick 8g": 25,
    "Reynolds Jetter Refill Blue": 10,
    "DOMS Note 1177": 59,
    "DOMS Note 1335": 30,
    "DOMS Note 8006": 40,
    "DOMS Note 8002": 28,
    "DOMS Pen Inxglo": 10,
    "DOMS Pen Xclusive": 12,
    "DOMS Pen Mirco": 5
  }
};

// LOAD SAVED
let savedItems = JSON.parse(localStorage.getItem("customItems")) || [];

// --- AUTHENTICATION SYSTEM ---
const defaultEmployees = {
  "Valarmathi": "81481",
  "Vishal": "90251",
  "Sharan Raj": "93605",
  "Sathya": "99525",
  "Harshavardhini": "82207",
  "Vaishnavi": "11111",
  "Vivek": "22222"
};

let employeesList = JSON.parse(localStorage.getItem("employeesList"));
if (!employeesList) {
  employeesList = defaultEmployees;
  localStorage.setItem("employeesList", JSON.stringify(employeesList));
} else {
  let updated = false;
  for (let key in defaultEmployees) {
    if (!employeesList[key]) {
      employeesList[key] = defaultEmployees[key];
      updated = true;
    }
  }
  if (updated) localStorage.setItem("employeesList", JSON.stringify(employeesList));
}

function checkLoginStatus() {
  let empSelect = document.getElementById("reportEmpFilter");
  if (empSelect && !empSelect.querySelector("option[value='Valarmathi']")) {
    Object.keys(employeesList).forEach(empName => {
      let opt = document.createElement("option");
      opt.value = empName;
      opt.text = empName;
      empSelect.add(opt);
    });
  }

  let savedSession = localStorage.getItem("currentUser");
  if (savedSession) {
    currentUser = JSON.parse(savedSession);
    loginSuccess();
  } else {
    document.getElementById("loginOverlay").classList.remove("hidden");
  }
}

function attemptLogin() {
  let u = document.getElementById("loginUsername").value;
  let p = document.getElementById("loginPassword").value;
  let err = document.getElementById("loginError");
  let adminPass = localStorage.getItem("adminPassword") || "Sharanraj@18";

  if (u === "nandhakumar" && p === adminPass) {
    currentUser = { id: "Nandhakumar", role: "admin" };
  } else if (employeesList[u] && p === employeesList[u]) {
    currentUser = { id: u, role: "employee" };
  }

  if (currentUser) {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    loginSuccess();
  } else {
    err.classList.remove("hidden");
  }
}

function loginSuccess() {
  document.getElementById("loginError").classList.add("hidden");
  
  // Kick off Animation Sequence
  document.getElementById("loginFormContainer").classList.add("hidden");
  document.getElementById("loginSuccessAnim").classList.remove("hidden");
  document.getElementById("loginSuccessAnim").classList.add("flex");

  setTimeout(() => {
    document.getElementById("loginOverlay").classList.add("hidden");
    // Reset state for next time
    setTimeout(() => {
      document.getElementById("loginFormContainer").classList.remove("hidden");
      document.getElementById("loginSuccessAnim").classList.add("hidden");
      document.getElementById("loginSuccessAnim").classList.remove("flex");
    }, 500);

    document.getElementById("currentUserLabel").innerText = `(${currentUser.id})`;
  
    if (currentUser.role === "admin") {
      document.getElementById("adminSettingsBtn").classList.remove("hidden");
      document.getElementById("adminFilterDiv").classList.remove("hidden");
      document.getElementById("adminPeriodDiv") && document.getElementById("adminPeriodDiv").classList.remove("hidden");
      document.getElementById("ownerDashboard") && document.getElementById("ownerDashboard").classList.remove("hidden");
    } else {
      document.getElementById("adminSettingsBtn").classList.add("hidden");
      document.getElementById("adminFilterDiv").classList.add("hidden");
      document.getElementById("adminPeriodDiv") && document.getElementById("adminPeriodDiv").classList.add("hidden");
      document.getElementById("ownerDashboard") && document.getElementById("ownerDashboard").classList.add("hidden");
    }
  
    document.getElementById("loginUsername").value = "nandhakumar";
    document.getElementById("loginPassword").value = "";
  
    if (!document.getElementById("reportsModal").classList.contains("hidden")) loadReports();
  }, 4000); // Wait 4 seconds as requested
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  document.getElementById("loginOverlay").classList.remove("hidden");
  document.getElementById("reportsModal").classList.add("hidden");
}

function openAdminSettings() {
  document.getElementById("adminSettingsModal").classList.remove("hidden");

  const container = document.getElementById("employeePasswordFields");
  if (container) {
    container.innerHTML = "";
    Object.keys(employeesList).forEach(user => {
      container.innerHTML += `
        <div class="mt-3">
          <label class="block text-sm font-bold text-gray-700 mb-1">Password for '${user}'</label>
          <input type="password" id="pwd_${user}" class="w-full border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none rounded" placeholder="Leave blank to skip">
        </div>
      `;
    });
  }
}

function saveAdminSettings() {
  let newAdminPwd = document.getElementById("newAdminPassword").value.trim();
  if (newAdminPwd) {
    if (newAdminPwd.length < 4) return showToast("Admin password too short");
    localStorage.setItem("adminPassword", newAdminPwd);
  }

  let changed = false;
  Object.keys(employeesList).forEach(user => {
    let input = document.getElementById("pwd_" + user);
    if (input && input.value.trim() !== "") {
      employeesList[user] = input.value.trim();
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem("employeesList", JSON.stringify(employeesList));
  }

  document.getElementById("newAdminPassword").value = "";
  document.getElementById("adminSettingsModal").classList.add("hidden");
  showToast("Settings updated successfully!");
}

// INITIALIZE APP
async function initApp() {
  checkLoginStatus();

  // Load Country Codes
  const codeSelect = document.getElementById("countryCode");
  codeSelect.innerHTML = "";
  countryDialCodes.forEach(country => {
    let option = document.createElement("option");
    option.value = country.d;
    option.text = `+${country.d} (${country.c})`;
    if (country.c === "IN") option.selected = true;
    codeSelect.add(option);
  });

  loadItems();
  changeBranch(); // Load initial branch header immediately
  renderBill();

  // Non-blocking cloud fetch
  updateDateAndInvoice();



  // Also run on blur to formalize the input field itself safely
  document.getElementById("customerName").addEventListener("blur", function (e) {
    e.target.value = e.target.value.replace(/\b\w/g, c => c.toUpperCase());
  });

  function updateReceiptMobile() {
    let mobile = document.getElementById("customerMobile").value.trim();
    let code = document.getElementById("countryCode").value;
    document.getElementById("receiptCustomerMobile").innerText = mobile ? `Ph: +${code} ${mobile}` : '';
  }

  document.getElementById("customerMobile").addEventListener("input", updateReceiptMobile);
  document.getElementById("countryCode").addEventListener("change", updateReceiptMobile);

  document.getElementById("customerGSTINInput").addEventListener("input", function (e) {
    let val = e.target.value.trim().toUpperCase();
    let receiptGstin = document.getElementById("receiptCustomerGSTINStr");
    if (val) {
      document.getElementById("receiptCustomerGSTINValue").innerText = val;
      receiptGstin.classList.remove("hidden");
    } else {
      receiptGstin.classList.add("hidden");
    }
    syncLeftPanelMeta(true);
  });
}

let currentCloudDate = null;

async function fetchCloudTime() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch("https://worldtimeapi.org/api/timezone/Asia/Kolkata", { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error("Cloud fetch failed");
    const data = await res.json();
    return new Date(data.datetime);
  } catch (e) {
    clearTimeout(timeoutId);
    console.warn("Cloud time unavailable, using local machine time.");
    return new Date();
  }
}

function getInvoiceFormat(counter) {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth(); // 0 = Jan, 3 = Apr
  const fy = month >= 3 ? `${year.toString().slice(-2)}-${(year + 1).toString().slice(-2)}` : `${(year - 1).toString().slice(-2)}-${year.toString().slice(-2)}`;

  return `INV/${fy}/${counter}`;
}

function updateInvoiceNo() {
  let counter = parseInt(localStorage.getItem("invoiceCounter"));
  if (isNaN(counter)) counter = 10001;

  // Auto-heal collision bug: ensure counter is strictly greater than past saved invoices
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];
  let existingMax = 10000;
  transactions.forEach(t => {
    // Extract numeric part safely from formats like INV/24-25/10001 or standalone 10001
    let match = String(t.invoiceNo).match(/\d+$/);
    let tNo = match ? parseInt(match[0]) : NaN;
    if (!isNaN(tNo) && tNo > existingMax) {
      existingMax = tNo;
    }
  });

  if (counter <= existingMax) {
    counter = existingMax + 1;
    localStorage.setItem("invoiceCounter", counter);
  }

  currentInvoiceNo = getInvoiceFormat(counter);

  let elem = document.getElementById("receiptInvoiceNoStr");
  if (elem) elem.textContent = `INVOICE NO: ${currentInvoiceNo}`;
}


async function updateDateAndInvoice() {
  // Pre-seed local time and generated invoice instantly
  const localD = new Date();
  currentDateStr = localD.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  let dateElem = document.getElementById("receiptDateStr");
  if (dateElem) dateElem.textContent = currentDateStr;

  // DON'T generate invoice number until user clicks Generate Invoice
  // updateInvoiceNo();

  let elem = document.getElementById("receiptInvoiceNoStr");
  if (elem && !currentInvoiceNo) elem.innerHTML = `INVOICE NO: <span class="text-gray-400 italic font-normal tracking-normal text-[10px]">Click Generate Invoice</span>`;

  const d = await fetchCloudTime();
  currentCloudDate = d;

  currentDateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  if (dateElem) dateElem.textContent = currentDateStr;
  const timeElem = document.getElementById("receiptTimeStr");
  if (timeElem) timeElem.textContent = timeStr;

  syncLeftPanelMeta();
}

// 4. AUTO TIME + DATE LIVE TICKER
setInterval(() => {
  const now = new Date();
  const timeElem = document.getElementById("receiptTimeStr");
  if (timeElem) timeElem.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

  if (!currentInvoiceNo) {
    const metaElem = document.getElementById("leftPanelInvoiceMeta");
    if (metaElem && !metaElem.classList.contains("hidden")) {
      const invStr = currentInvoiceNo || "(Not Generated)";
      metaElem.textContent = `BILL #${invStr} • ${currentDateStr} ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}`;
    }
  }
}, 1000);

function generateNewInvoice() {
  updateInvoiceNo();
  document.getElementById("generateInvoiceBtn").classList.add("hidden");
  document.getElementById("printBtn").classList.remove("hidden");
  syncLeftPanelMeta(true);
}

function syncLeftPanelMeta(forceShow = false) {
  const metaElem = document.getElementById("leftPanelInvoiceMeta");
  if (!metaElem) return;

  const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const invStr = currentInvoiceNo || "(Not Generated)";
  metaElem.textContent = `BILL #${invStr} • ${currentDateStr} ${timeStr}`;

  // Show if forced (e.g. typing name), or if bill items exist
  if (forceShow || billItems.length > 0) {
    metaElem.classList.remove("hidden");
  } else {
    metaElem.classList.add("hidden");
  }
}

// BRANCH MANAGEMENT
function changeBranch() {
  const selected = document.getElementById("branchSelector").value;
  const data = branchData[selected];

  document.getElementById("receiptHeaderCompanyName").textContent = data.name;

  // Render bottom contact section dynamically
  document.getElementById("contactPhones").textContent = data.phones;
  document.getElementById("contactEmail").textContent = data.email;
  document.getElementById("contactAddress").textContent = data.address;
  document.getElementById("gstinValue").textContent = data.gstin;
}

// LOAD POS ITEMS DROPDOWN
function loadItems() {
  let select = document.getElementById("item");
  select.innerHTML = "";

  Object.keys(items[currentCategory]).forEach(item => {
    let option = document.createElement("option");
    option.text = item;
    select.add(option);
  });

  savedItems.forEach(obj => {
    let option = document.createElement("option");
    option.text = obj.name;
    select.add(option);
  });

  // Auto fill first item
  autoFillPrice();
}

// CATEGORY SWITCH
function setCategory(cat, btn) {
  currentCategory = cat;
  loadItems();

  document.querySelectorAll(".tab").forEach(b => {
    b.classList.remove("active-tab", "text-white", "bg-blue-600", "hover:bg-blue-700");
    b.classList.add("bg-white", "text-gray-600", "hover:bg-gray-50");
  });

  btn.classList.remove("bg-white", "text-gray-600", "hover:bg-gray-50");
  btn.classList.add("active-tab", "bg-blue-600", "text-white", "hover:bg-blue-700");
}

// SEARCH
function filterItems() {
  let search = document.getElementById("search").value.toLowerCase();
  let select = document.getElementById("item");

  select.innerHTML = "";

  Object.keys(items[currentCategory]).forEach(item => {
    if (item.toLowerCase().includes(search)) {
      let option = document.createElement("option");
      option.text = item;
      select.add(option);
    }
  });

  savedItems.forEach(obj => {
    if (obj.name.toLowerCase().includes(search)) {
      let option = document.createElement("option");
      option.text = obj.name;
      select.add(option);
    }
  });
  // Fill if available
  if (select.options.length > 0) autoFillPrice();
}

// AUTO PRICE
function autoFillPrice() {
  let itemSelect = document.getElementById("item");
  if (!itemSelect.value) return;

  let item = itemSelect.value;

  if (items[currentCategory] && items[currentCategory][item]) {
    document.getElementById("price").value = items[currentCategory][item];
  } else {
    let found = savedItems.find(x => x.name === item);
    if (found) {
      document.getElementById("price").value = found.price;
    }
  }
}

// SAVE CUSTOM ITEM
function saveCustomItem() {
  let name = document.getElementById("customItem").value.trim();

  if (!name) return showToast("Enter custom item name");

  let price = parseFloat(prompt("Enter standard price for " + name + " (₹):", "10"));
  if (isNaN(price) || price <= 0) return showToast("Invalid price. Item not saved.");

  // Check if exists
  if (savedItems.find(x => x.name === name)) {
    return showToast("Item already exists in memory");
  }

  savedItems.push({ name, price });
  localStorage.setItem("customItems", JSON.stringify(savedItems));

  document.getElementById("customItem").value = "";
  loadItems();

  showToast(name + " Saved to Custom Items ✅");
}

// ADD ITEM TO BILL
function addItem() {
  let item = document.getElementById("item").value;
  let price = parseFloat(document.getElementById("price").value);
  let qty = parseInt(document.getElementById("qty").value);

  let discountType = document.getElementById("discountType").value;
  let discountValue = parseFloat(document.getElementById("discountValue").value) || 0;

  if (!item) return showToast("Select an item.");
  if (isNaN(price) || price <= 0) return showToast("Enter a valid price.");
  if (isNaN(qty) || qty <= 0) return showToast("Enter a valid quantity (min 1).");

  let base = price * qty;

  let discount = 0;
  if (discountType === "amount") discount = discountValue;
  if (discountType === "percent") discount = base * (discountValue / 100);

  // Prevent over-discounting
  if (discount > base) discount = base;

  let afterDiscount = base - discount;
  let gst = afterDiscount * 0.18; // We calculate final GST on subtotal, but it's good to know line details
  let totalLinePrice = afterDiscount;

  billItems.push({
    item, qty, price, discount, afterDiscount
  });

  // Reset qty and discount inputs for next add
  document.getElementById("qty").value = "";
  document.getElementById("discountValue").value = "";
  document.getElementById("discountType").value = "none";
  document.getElementById("search").value = ""; // clear search
  filterItems(); // reset search

  renderBill();

  // Scroll to bottom of receipt
  const receiptContainer = document.getElementById("receiptDocument").parentElement;
  receiptContainer.scrollTop = receiptContainer.scrollHeight;
  syncLeftPanelMeta(true); // Always show when an item is added
}

// REMOVE ITEM
function removeItem(index) {
  billItems.splice(index, 1);
  renderBill();
}

// RENDER BILL
function renderBill() {
  let listHTML = "";
  subtotal = 0;

  if (billItems.length === 0) {
    document.getElementById("emptyCart").classList.remove("hidden");
  } else {
    document.getElementById("emptyCart").classList.add("hidden");
  }

  billItems.forEach((row, i) => {
    subtotal += row.afterDiscount;
    listHTML += `
        <tr class="hover:bg-gray-100 text-gray-800 transition">
            <td class="py-2.5 px-2 border-b border-gray-100 text-center font-medium">${i + 1}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 font-bold max-w-[200px] truncate break-words">${row.item}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 text-center font-medium">${row.qty}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 text-right border-l border-dashed border-gray-200">₹${row.price.toFixed(2)}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 text-right text-red-500 font-medium">${row.discount > 0 ? '-₹' + row.discount.toFixed(2) : '-'}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 text-right font-black text-gray-900">₹${row.afterDiscount.toFixed(2)}</td>
            <td class="py-2.5 px-2 border-b border-gray-100 text-center no-print border-l border-dashed border-gray-200">
                <button onclick="removeItem(${i})" class="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-full transition mx-auto flex" title="Remove Item">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </td>
        </tr>`;
  });

  document.getElementById("list").innerHTML = listHTML;

  let gstEnabled = document.getElementById("gstToggle").checked;
  if (gstEnabled) {
    gstTotal = subtotal * 0.18;
    let cgst = gstTotal / 2;
    let sgst = gstTotal / 2;

    document.getElementById("cgstRow").classList.remove("hidden");
    document.getElementById("cgstRow").classList.add("flex");
    document.getElementById("sgstRow").classList.remove("hidden");
    document.getElementById("sgstRow").classList.add("flex");

    document.getElementById("cgstTotal").innerText = "₹ " + cgst.toFixed(2);
    document.getElementById("sgstTotal").innerText = "₹ " + sgst.toFixed(2);

    document.getElementById("receiptGSTIN").style.display = "inline-block";
  } else {
    gstTotal = 0;

    document.getElementById("cgstRow").classList.remove("flex");
    document.getElementById("cgstRow").classList.add("hidden");
    document.getElementById("sgstRow").classList.remove("flex");
    document.getElementById("sgstRow").classList.add("hidden");

    document.getElementById("receiptGSTIN").style.display = "none";
  }

  let grandTotal = subtotal + gstTotal;
  let roundedTotal = Math.round(grandTotal);
  let roundOff = roundedTotal - grandTotal;

  document.getElementById("subtotal").innerText = "₹ " + subtotal.toFixed(2);
  let roundOffElem = document.getElementById("roundOffValue");
  if (roundOffElem) roundOffElem.innerText = "₹ " + roundOff.toFixed(2);

  document.getElementById("total").innerText = "₹ " + roundedTotal.toFixed(2);

  let wordsElem = document.getElementById("amountWords");
  if (wordsElem) {
    wordsElem.innerText = numberToWords(roundedTotal) + " Rupees Only";
  }
}

// NUMBER TO WORDS (Indian Style)
function numberToWords(num) {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];

  if (num === 0) return "Zero";
  if (num < 10) return ones[num];
  if (num < 20) return teens[num - 10];
  if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 !== 0 ? " " + ones[num % 10] : "");
  if (num < 1000) return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 !== 0 ? " and " + numberToWords(num % 100) : "");
  if (num < 100000) return numberToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 !== 0 ? " " + numberToWords(num % 1000) : "");
  if (num < 10000000) return numberToWords(Math.floor(num / 100000)) + " Lakh" + (num % 100000 !== 0 ? " " + numberToWords(num % 100000) : "");

  return num + ""; // fallback
}

// TOGGLE GST
function toggleGST() {
  renderBill();
}

// SAVE TRANSACTION
function saveTransaction() {
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];
  let invoiceNo = currentInvoiceNo;

  if (!invoiceNo) return; // Do not save if invoice isn't generated yet

  let existingIndex = transactions.findIndex(t => t.invoiceNo === invoiceNo);

  let transaction = {
    date: currentCloudDate ? currentCloudDate.toISOString() : new Date().toISOString(),
    invoiceNo: invoiceNo,
    customer: document.getElementById("customerName").value.trim() || "Cash Customer",
    customerGSTIN: document.getElementById("customerGSTINInput").value.trim().toUpperCase(),
    subtotal: subtotal,
    gst: gstTotal,
    total: Math.round(subtotal + gstTotal),
    createdBy: currentUser ? currentUser.id : "unknown",
    deleted: false
  };

  if (existingIndex >= 0) {
    // True Auto-Save: Update the existing transaction directly in localstorage
    transactions[existingIndex] = transaction;
  } else {
    // New transaction, save and increment the counter
    transactions.push(transaction);
    let currentCounter = parseInt(localStorage.getItem("invoiceCounter") || "10001");
    localStorage.setItem("invoiceCounter", currentCounter + 1);
  }

  localStorage.setItem("dailyTransactions", JSON.stringify(transactions));
}

// CLEAR BILL
async function clearBill(force = false) {
  if (billItems.length === 0) return;
  if (force === true || confirm("Are you sure you want to clear the entire bill?")) {
    billItems = [];
    document.getElementById("customerName").value = "";
    document.getElementById("customerMobile").value = "";
    document.getElementById("customerGSTINInput").value = "";
    document.getElementById("receiptCustomerName").innerText = "Cash Customer";
    document.getElementById("receiptCustomerMobile").innerText = "";
    document.getElementById("receiptCustomerGSTINStr").classList.add("hidden");

    currentInvoiceNo = "";
    document.getElementById("generateInvoiceBtn").classList.remove("hidden");
    document.getElementById("printBtn").classList.add("hidden");

    updateDateAndInvoice();
    renderBill();
    syncLeftPanelMeta(false);
  }
}

// CONFIRM BILL
function confirmBill() {
  if (billItems.length === 0) {
    showToast("Cannot confirm an empty bill! Please add items.");
    return;
  }
  if (!currentInvoiceNo) {
    showToast("Please click 'Generate Invoice' first before confirming!");
    return;
  }

  let popup = document.getElementById("whatsappPopupModal");
  if (popup) {
    popup.classList.remove("hidden");
  } else {
    // Fallback if UI not loaded
    saveTransaction();
    clearBill(true);
  }
}

function skipWhatsApp() {
  document.getElementById("whatsappPopupModal").classList.add("hidden");
  saveTransaction();
  clearBill(true);
}

function executeWhatsAppSend() {
  document.getElementById("whatsappPopupModal").classList.add("hidden");
  sendWhatsApp();
}

// PRINT
async function printReceipt() {
  if (billItems.length === 0) {
    showToast("Cannot print an empty bill! Please add items.");
    return;
  }
  if (!currentInvoiceNo) {
    showToast("Please click 'Generate Invoice' to get an invoice number before printing!");
    return;
  }
  saveTransaction();
  window.print();

  // Auto update / clear after putting a bill
  setTimeout(() => {
    clearBill(true);
  }, 500);
}

// SEND WHATSAPP
async function sendWhatsApp() {
  if (billItems.length === 0) {
    showToast("Cannot send an empty bill. Please add items.");
    return;
  }

  let countryCode = document.getElementById("countryCode").value;
  let mobile = document.getElementById("customerMobile").value.replace(/\s+/g, '');

  if (!mobile) {
    showToast("Please enter the customer's Mobile Number in the Left Panel first.");
    return;
  }

  let fullMobile = countryCode + mobile;

  let customerName = document.getElementById("customerName").value.trim() || "Customer";
  let customerGSTIN = document.getElementById("customerGSTINInput").value.trim().toUpperCase();
  let invoiceNo = currentInvoiceNo || localStorage.getItem("invoiceCounter") || "10001";
  let dateStr = currentDateStr || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  let shopGSTIN = document.getElementById("gstinValue").innerText;

  let msg = `## *SRI SATHYA XEROX & E-SERVICES*\n\n`;
  if (shopGSTIN) msg += `*Shop GSTIN:* ${shopGSTIN}\n`;
  msg += `*Invoice No:* ${invoiceNo}\n`;
  msg += `*Date:* ${dateStr}\n\n`;
  msg += `*Bill To:* ${customerName}\n`;
  if (customerGSTIN) msg += `*Buyer GSTIN:* ${customerGSTIN}\n`;
  msg += `\n--------------------------\n\n`;
  msg += `*Item Details:*\n\n`;

  msg += `*S.No* | *Description* | *Qty* | *Price(₹)* | *Amount(₹)*\n`;

  billItems.forEach((row, i) => {
    msg += `${i + 1} | ${row.item} | ${row.qty} | ${row.price.toFixed(2)} | ${row.afterDiscount.toFixed(2)}\n`;
  });

  msg += `\n--------------------------\n\n`;
  msg += `*Subtotal:* ₹ ${subtotal.toFixed(2)}\n`;

  let gstEnabled = document.getElementById("gstToggle").checked;
  if (gstEnabled && gstTotal > 0) {
    let splitTax = gstTotal / 2;
    msg += `*CGST (9%):* ₹ ${splitTax.toFixed(2)}\n`;
    msg += `*SGST (9%):* ₹ ${splitTax.toFixed(2)}\n`;
  }

  let grandTotal = subtotal + gstTotal;
  let roundedTotal = Math.round(grandTotal);
  msg += `*Grand Total:* ₹ ${roundedTotal.toFixed(2)}\n\n`;

  msg += `--------------------------\n\n`;
  msg += `*Thank you for shopping with us!* 😊\n`;
  msg += `*Visit Again!*\n`;

  let encodedMsg = encodeURIComponent(msg);
  let whatsappUrl = `https://wa.me/${fullMobile}?text=${encodedMsg}`;

  // Save the transaction on send as well to record the sale
  saveTransaction();

  // STABLE CAPTURE GUARANTEE
  await new Promise(requestAnimationFrame);
  await new Promise(resolve => setTimeout(resolve, 200));

  // Try Auto PDF Download before launching WhatsApp
  const receiptElem = document.getElementById('receiptDocument');
  if (typeof html2pdf !== 'undefined' && receiptElem) {
    let opt = {
      margin: 5,
      filename: `Invoice_${invoiceNo.replace(/\//g, '-')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(receiptElem).save().then(() => {
      window.open(whatsappUrl, '_blank');
      setTimeout(() => {
        clearBill(true);
      }, 1000);
    });
  } else {
    window.open(whatsappUrl, '_blank');
    setTimeout(() => {
      clearBill(true);
    }, 500);
  }
}

// DAILY REPORTS MANAGER
function openReportsModal() {
  document.getElementById("reportsModal").classList.remove("hidden");
  document.getElementById("reportDate").valueAsDate = new Date();
  loadReports();
}

function closeReportsModal() {
  document.getElementById("reportsModal").classList.add("hidden");
}

function loadReports() {
  const selectedDateStr = document.getElementById("reportDate").value;
  const periodElem = document.getElementById("reportPeriod");
  const period = periodElem ? periodElem.value : "daily";
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];

  let filtered = transactions;

  if (period === "daily") {
    filtered = transactions.filter(t => t.date.startsWith(selectedDateStr));
  } else {
    let refDate = new Date(selectedDateStr);
    if (!isNaN(refDate.getTime())) {
      if (period === "weekly") {
        let sevenDaysAgo = new Date(refDate);
        sevenDaysAgo.setDate(refDate.getDate() - 7);
        filtered = transactions.filter(t => {
          let tD = new Date(t.date);
          return tD >= sevenDaysAgo && tD <= new Date(refDate.getTime() + 86400000);
        });
      } else if (period === "monthly") {
        let y = refDate.getFullYear();
        let m = refDate.getMonth();
        filtered = transactions.filter(t => {
          let tD = new Date(t.date);
          return tD.getFullYear() === y && tD.getMonth() === m;
        });
      } else if (period === "yearly") {
        let y = refDate.getFullYear();
        filtered = transactions.filter(t => {
          let tD = new Date(t.date);
          return tD.getFullYear() === y;
        });
      }
    }
  }

  if (currentUser && currentUser.role === "admin") {
    let empFilter = document.getElementById("reportEmpFilter").value;
    if (empFilter !== "ALL") {
      filtered = filtered.filter(t => t.createdBy === empFilter);
    }

    // Setup Staff Performance Dashboard
    let staffPerf = {};
    Object.keys(employeesList).forEach(e => staffPerf[e] = 0);
    staffPerf["Nandhakumar"] = 0;

    let basePeriodTx = transactions;
    if (period === "daily") {
      basePeriodTx = transactions.filter(t => t.date.startsWith(selectedDateStr));
    } else {
      let refD = new Date(selectedDateStr);
      if (period === "weekly") {
        let sda = new Date(refD); sda.setDate(refD.getDate() - 7);
        basePeriodTx = transactions.filter(t => new Date(t.date) >= sda && new Date(t.date) <= new Date(refD.getTime() + 86400000));
      } else if (period === "monthly") {
        basePeriodTx = transactions.filter(t => new Date(t.date).getFullYear() === refD.getFullYear() && new Date(t.date).getMonth() === refD.getMonth());
      } else if (period === "yearly") {
        basePeriodTx = transactions.filter(t => new Date(t.date).getFullYear() === refD.getFullYear());
      }
    }

    basePeriodTx.forEach(t => {
      if (!t.deleted) {
        if (!staffPerf[t.createdBy]) staffPerf[t.createdBy] = 0;
        staffPerf[t.createdBy] += t.total;
      }
    });

    let dbHtml = "";
    Object.keys(staffPerf).forEach(name => {
      if (staffPerf[name] > 0 || employeesList[name] || name === "Nandhakumar") {
        let display = name === "Nandhakumar" ? "Nandhakumar (Owner)" : name;
        dbHtml += `<div class="bg-white p-3 rounded shadow-sm border border-orange-100 flex flex-col items-center justify-center text-center hover:shadow transition">
             <span class="text-[10px] font-black text-gray-400 uppercase w-full whitespace-nowrap overflow-hidden text-ellipsis mb-1 tracking-wider" title="${display}">${display}</span>
             <span class="text-xl font-black text-[#1e2759]">₹${staffPerf[name].toFixed(2)}</span>
        </div>`;
      }
    });
    let grid = document.getElementById("staffPerformanceGrid");
    if (grid) grid.innerHTML = dbHtml;

  } else {
    // Employees only see THEIR active bills
    filtered = filtered.filter(t => t.createdBy === currentUser.id && !t.deleted);
  }

  let html = "";
  let totalSales = 0;

  filtered.forEach(t => {
    let time = new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (!t.deleted) totalSales += t.total;

    let isDeleted = t.deleted;
    let rowClass = isDeleted ? "bg-red-50 opacity-70" : "hover:bg-gray-50";
    let textClass = isDeleted ? "line-through text-red-500" : "text-[#1e2759]";

    let actionBtn = "";
    if (currentUser && currentUser.role === "admin") {
      if (isDeleted) {
        actionBtn = `<button onclick="restoreTransaction('${t.invoiceNo}')" class="text-xs bg-green-500 text-white px-2 py-1 rounded font-bold hover:bg-green-600">Restore</button>`;
      } else {
        actionBtn = `<button onclick="deleteTransaction('${t.invoiceNo}')" class="text-xs bg-red-500 text-white px-2 py-1 rounded font-bold hover:bg-red-600">Delete</button>`;
      }
    } else {
      // Employee
      actionBtn = `<button onclick="deleteTransaction('${t.invoiceNo}')" class="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 rounded font-bold px-2 py-1 transition scale-125">🗑️</button>`;
    }

    let adminMeta = "";
    if (currentUser && currentUser.role === "admin") {
      adminMeta = `<div class="text-[10px] text-gray-500 uppercase mt-0.5">By: ${t.createdBy}</div>`;
      if (isDeleted) adminMeta += `<div class="text-[10px] text-red-600 font-bold uppercase mt-0.5">Del By: ${t.deletedBy}</div>`;
    }

    html += `
            <tr class="${rowClass} border-b border-gray-200/20 hover:bg-black/5 transition">
                <td class="p-3 text-xs font-semibold opacity-70">${time}</td>
                <td class="p-3 font-bold ${textClass}">${t.invoiceNo} ${adminMeta}</td>
                <td class="p-3 font-medium">${t.customer}</td>
                <td class="p-3 text-right">₹${t.subtotal.toFixed(2)}</td>
                <td class="p-3 text-right">₹${t.gst.toFixed(2)}</td>
                <td class="p-3 text-right font-black ${isDeleted ? 'text-red-500 line-through' : 'text-green-600'}">₹${t.total.toFixed(2)}</td>
                <td class="p-3 text-center no-print">${actionBtn}</td>
            </tr>
        `;
  });

  document.getElementById("reportsList").innerHTML = html;
  document.getElementById("reportTotalSales").innerText = "₹ " + totalSales.toFixed(2);

  if (filtered.length === 0) {
    document.getElementById("noReports").classList.remove("hidden");
    document.getElementById("reportsTable").classList.add("hidden");
  } else {
    document.getElementById("noReports").classList.add("hidden");
    document.getElementById("reportsTable").classList.remove("hidden");
  }

  renderChart(filtered);
}

// Chart.js Sales Graph Engine
let salesChartInstance = null;
function renderChart(transactions) {
  const ctx = document.getElementById("salesChart");
  if (!ctx) return;

  if (salesChartInstance) {
    salesChartInstance.destroy();
  }

  // Aggregate by Date for Bar Chart
  let salesData = {};
  transactions.forEach(t => {
    if (t.deleted) return;
    let dateKey = new Date(t.date).toLocaleDateString('en-GB');
    salesData[dateKey] = (salesData[dateKey] || 0) + t.total;
  });

  const labels = Object.keys(salesData);
  const data = Object.values(salesData);

  let textColor = document.body.classList.contains('dark') ? '#cbd5e1' : '#475569';

  salesChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels.length ? labels : ["No Data"],
      datasets: [{
        label: "Sales (₹)",
        data: data.length ? data : [0],
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 1,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: textColor } }
      },
      scales: {
        x: { ticks: { color: textColor }, grid: { color: "rgba(200, 200, 200, 0.1)" } },
        y: { ticks: { color: textColor }, grid: { color: "rgba(200, 200, 200, 0.1)" } }
      }
    }
  });
}

function deleteTransaction(invoiceNo) {
  if (!confirm("Are you sure you want to delete this bill?")) return;
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];
  let t = transactions.find(x => x.invoiceNo === invoiceNo);
  if (t) {
    t.deleted = true;
    t.deletedBy = currentUser.id;
    localStorage.setItem("dailyTransactions", JSON.stringify(transactions));
    loadReports();
    showToast("Bill marked as deleted.");
  }
}

// UI PRO PACK LOGIC
function showToast(msg) {
  let t = document.createElement("div");
  t.innerText = msg;
  t.style.position = "fixed";
  t.style.bottom = "20px";
  t.style.right = "20px";
  t.style.background = "#22c55e";
  t.style.color = "white";
  t.style.padding = "12px 24px";
  t.style.borderRadius = "8px";
  t.style.fontWeight = "bold";
  t.style.boxShadow = "0 8px 32px rgba(0,0,0,0.2)";
  t.style.zIndex = "9999";
  t.style.transition = "all 0.3s ease";
  t.style.transform = "translateY(100px)";
  t.style.opacity = "0";

  document.body.appendChild(t);

  setTimeout(() => {
    t.style.transform = "translateY(0)";
    t.style.opacity = "1";
  }, 10);

  setTimeout(() => {
    t.style.transform = "translateY(100px)";
    t.style.opacity = "0";
    setTimeout(() => t.remove(), 300);
  }, 2500);
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  if (salesChartInstance) {
    loadReports(); // Re-render chart to flip axis colors
  }
}

window.updateCustomerName = function() {
  let name = document.getElementById("customerName").value;
  let titleCaseName = name.replace(/\b\w/g, c => c.toUpperCase());
  document.getElementById("receiptCustomerName").innerText = titleCaseName.trim() || 'Cash Customer';
  syncLeftPanelMeta(true);
};

function restoreTransaction(invoiceNo) {
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];
  let t = transactions.find(x => x.invoiceNo === invoiceNo);
  if (t) {
    t.deleted = false;
    delete t.deletedBy;
    localStorage.setItem("dailyTransactions", JSON.stringify(transactions));
    loadReports();
  }
}

function exportToCSV() {
  const selectedDateStr = document.getElementById("reportDate").value;
  let transactions = JSON.parse(localStorage.getItem("dailyTransactions")) || [];
  let filtered = transactions.filter(t => t.date.startsWith(selectedDateStr));

  if (filtered.length === 0) return showToast("No reports to export for this date.");

  let csv = "Time,Invoice No,Customer,Subtotal,GST,Grand Total,Status,CreatedBy,DeletedBy\n";
  filtered.forEach(t => {
    let time = new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let status = t.deleted ? "Deleted" : "Active";
    csv += `"${time}","${t.invoiceNo}","${t.customer}",${t.subtotal},${t.gst},${t.total},${status},${t.createdBy},${t.deletedBy || ''}\n`;
  });

  let blob = new Blob([csv], { type: "text/csv" });
  let url = window.URL.createObjectURL(blob);
  let a = document.createElement("a");
  a.setAttribute("href", url);
  a.setAttribute("download", `SRI_SATHYA_REPORT_${selectedDateStr}.csv`);
  a.click();
}

// Run init on load
initApp();
