// Campus Canteen: external JavaScript for WT Lab 03.
var canteenName = "Campus Canteen"; // Function/global scoped in this classic script.
const GST_RATE = 0.05;
let cartQuantity = 0;
const foods = [
  { id: "rice", name: "Veg Fried Rice", price: 80, color: "#e6c379", note: "Wok-tossed rice and vegetables" },
  { id: "biryani", name: "Chicken Biryani", price: 150, color: "#e8a372", note: "Fragrant rice with spiced chicken" },
  { id: "dosa", name: "Masala Dosa", price: 60, color: "#efd29a", note: "Crisp dosa with potato filling" },
  { id: "sandwich", name: "Sandwich", price: 50, color: "#efb9d1", note: "Toasted bread and fresh vegetables" },
  { id: "juice", name: "Fresh Juice", price: 40, color: "#f3b66d", note: "Freshly squeezed orange juice" }
];
const cart = new Map();
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const byId = (id) => document.getElementById(id);
const format = (amount) => rupees.format(amount);
const output = (id, text) => { byId(id).textContent = text; };
function report(id, text) {
  output(id, text);
  console.log(text);
}
let eventLines = [];
function logEvent(text) {
  eventLines.unshift(text);
  eventLines = eventLines.slice(0, 24);
  output("event-output", eventLines.join("\n"));
  console.log(text);
}

// IIFE: runs immediately to initialize the application.
(function initializeCanteen() {
  console.log(canteenName + " Application Initialized");
})();

// MODULE 1: variables and scope
byId("scope-btn").addEventListener("click", () => {
  var localCanteen = canteenName;
  let quantity = 3;
  const gstPercent = 5;
  const lines = [
    "Global scope: " + canteenName,
    "var (function scope): " + localCanteen,
    "let (reassignable): quantity = " + quantity,
    "const (fixed binding): GST = " + gstPercent + "%"
  ];
  quantity = 4;
  lines.push("After reassignment: quantity = " + quantity);
  if (quantity > 0) {
    let discount = 10;
    const item = "Veg Fried Rice";
    lines.push("Block scope: " + item + ", discount " + discount + "%");
  }
  function outerCart() {
    let total = 500;
    function innerDisplay() {
      lines.push("Lexical scope: inner function reads outer total = " + total);
    }
    innerDisplay();
  }
  outerCart();
  lines.push("Food: Veg Fried Rice | Price: " + format(80) + " | Quantity: " + quantity);
  report("scope-output", lines.join("\n"));
});

// MODULE 2: functions, including a declaration, expression and arrow.
function calculateTotal(price, quantity) {
  return price * quantity;
}
const calculateGST = function(amount) {
  return amount * GST_RATE;
};
const calculateDiscount = (amount) => amount * 0.10;
function welcome() {
  return "Welcome to " + canteenName;
}
function showOrderMessage() {
  report("function-output", "Order placed successfully (example without an explicit return).");
}
byId("functions").querySelectorAll("[data-function]").forEach((button) => {
  // An anonymous callback handles the click.
  button.addEventListener("click", function() {
    switch (button.dataset.function) {
      case "declaration":
        report("function-output", "Declaration\ncalculateTotal(80, 2) = " + format(calculateTotal(80, 2)));
        break;
      case "expression":
        report("function-output", "Expression\ncalculateGST(500) = " + format(calculateGST(500)));
        break;
      case "arrow":
        report("function-output", "Arrow function\ncalculateDiscount(500) = " + format(calculateDiscount(500)));
        break;
      case "anonymous":
        report("function-output", "An anonymous function handled this click.");
        break;
      case "iife":
        (function() {
          report("function-output", "IIFE: " + canteenName + " initialized immediately.");
        })();
        break;
      case "parameters":
        function addExample(item, quantity) {
          return item + " × " + quantity;
        }
        report("function-output", "Parameters: " + addExample("Biryani", 2));
        break;
      case "no-parameters":
        report("function-output", welcome());
        break;
      case "no-return":
        showOrderMessage();
        break;
    }
  });
});

// MODULE 3: mouse, keyboard, form, window and document events.
const pad = byId("mouse-pad");
["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "mousemove"].forEach((type) => {
  pad.addEventListener(type, (event) => {
    if (type === "mouseover") pad.classList.add("hovered");
    if (type === "mouseout") pad.classList.remove("hovered", "pressed");
    if (type === "mousedown") pad.classList.add("pressed");
    if (type === "mouseup") pad.classList.remove("pressed");
    // Limit movement logs so other events remain readable.
    if (type === "mousemove" && Math.random() > 0.08) return;
    logEvent(type + (type === "mousemove" ? " at " + event.clientX + ", " + event.clientY : ""));
  });
});
byId("mouse-test").addEventListener("click", () => {
  ["mouseover", "mousedown", "mouseup", "click", "dblclick", "mousemove", "mouseout"].forEach((type) => {
    pad.dispatchEvent(new MouseEvent(type, { bubbles: true }));
  });
});
const eventSearch = byId("event-search");
function matchingFoods(value) {
  return foods.filter((food) => food.name.toLowerCase().includes(value.trim().toLowerCase()));
}
["keydown", "keyup", "input"].forEach((type) => {
  eventSearch.addEventListener(type, (event) => {
    if (type === "input") {
      const matches = matchingFoods(eventSearch.value).map((food) => food.name);
      output("search-results", matches.length ? "Matches: " + matches.join(", ") : "No matching food.");
      logEvent("input: " + eventSearch.value);
    } else {
      logEvent(type + ": " + event.key);
    }
  });
});
byId("keyboard-test").addEventListener("click", () => {
  eventSearch.focus();
  logEvent("Keyboard test: type in the search field.");
});
byId("form-test").addEventListener("click", () => {
  byId("event-name").focus();
  logEvent("Form test: enter a name, change quantity or submit.");
});
["focus", "blur", "input"].forEach((type) => {
  byId("event-name").addEventListener(type, () => logEvent(type + ": customer name"));
});
byId("event-quantity").addEventListener("change", (event) => logEvent("change: quantity " + event.target.value));
byId("event-form").addEventListener("submit", (event) => {
  event.preventDefault();
  logEvent("submit: example order for " + byId("event-name").value);
});
byId("clear-log").addEventListener("click", () => {
  eventLines = [];
  output("event-output", "Event log cleared.");
});
document.addEventListener("DOMContentLoaded", () => logEvent("DOMContentLoaded: HTML parsed"));
window.addEventListener("load", () => logEvent("load: page resources loaded"));
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => logEvent("resize: " + window.innerWidth + "px"), 250);
});
let scrollLogged = false;
window.addEventListener("scroll", () => {
  if (!scrollLogged) {
    logEvent("scroll: page moved");
    scrollLogged = true;
  }
  clearTimeout(window.canteenScrollTimer);
  window.canteenScrollTimer = setTimeout(() => { scrollLogged = false; }, 500);
}, { passive: true });

// MODULE 4: event handling and programmatic triggers.
function inlineMessage() {
  report("trigger-output", "Inline onclick handler executed.");
}
byId("property-btn").onclick = function() {
  report("trigger-output", "DOM onclick property executed.");
};
function listenerMessage() {
  report("trigger-output", "addEventListener handler executed.");
}
byId("listener-btn").addEventListener("click", listenerMessage);
byId("remove-listener").addEventListener("click", () => {
  byId("listener-btn").removeEventListener("click", listenerMessage);
  report("trigger-output", "Listener removed. Try Add Listener; restore it to run again.");
});
byId("restore-listener").addEventListener("click", () => {
  byId("listener-btn").addEventListener("click", listenerMessage);
  report("trigger-output", "Listener restored.");
});
byId("trigger-target").addEventListener("click", () => {
  report("trigger-output", "The target click handler ran via click().");
});
byId("trigger-btn").addEventListener("click", () => byId("trigger-target").click());
byId("generate-event").addEventListener("click", () => {
  byId("cart").dispatchEvent(new CustomEvent("itemAdded", { detail: { item: "Demo item", demo: true } }));
});
byId("auto-add").addEventListener("click", () => {
  byId("menu-search").value = "";
  renderMenu();
  const button = byId("food-menu").querySelector('[data-add="juice"]');
  button.click();
  report("trigger-output", "Auto Add used click() on Fresh Juice. The cart was updated.");
});
byId("cart").addEventListener("itemAdded", (event) => {
  console.log("Cart event:", event.detail);
  if (event.detail.demo) {
    report("trigger-output", "Custom event received: " + event.detail.item + " (demonstration only).");
  }
});
document.addEventListener("orderPlaced", (event) => {
  console.log("Order placed:", event.detail);
});

// MODULE 5: browser popup boxes.
byId("alert-btn").addEventListener("click", () => {
  alert("Order placed successfully! (Example notification)");
  report("popup-output", "alert(): message acknowledged.");
});
byId("confirm-btn").addEventListener("click", () => {
  const confirmed = confirm("Do you want to place the example order?");
  report("popup-output", "confirm(): " + (confirmed ? "Order confirmed." : "Order cancelled."));
});
byId("prompt-btn").addEventListener("click", () => {
  const name = prompt("Enter your name:");
  report("popup-output", name === null ? "prompt(): cancelled." : "Customer name: " + (name.trim() || "(empty)"));
});

// MINI APPLICATION: illustrations use only fixed artwork and numeric positions.
function foodArt(id) {
  let art = "";
  const plate = '<circle cx="75" cy="75" r="64" fill="#fff4d9" stroke="#d1b88b" stroke-width="2"/><circle cx="75" cy="75" r="54" fill="#e7d5ad"/>';
  if (id === "rice" || id === "biryani") {
    art = plate + '<circle cx="75" cy="75" r="51" fill="' + (id === "rice" ? "#edbd66" : "#da8942") + '"/>';
    for (let i = 0; i < 82; i++) {
      const a = i * 2.39996;
      const r = 48 * Math.sqrt(i / 82);
      const x = 75 + r * Math.cos(a);
      const y = 75 + r * Math.sin(a);
      art += '<ellipse cx="' + x + '" cy="' + y + '" rx="4.4" ry="1.7" fill="' + ["#f8d991", "#e9a64c", "#ffe4a8"][i % 3] + '" transform="rotate(' + (i * 37 % 180) + ' ' + x + ' ' + y + ')"/>';
    }
    for (let i = 0; i < 9; i++) {
      const a = i * .73;
      art += '<circle cx="' + (75 + 35 * Math.cos(a)) + '" cy="' + (75 + 35 * Math.sin(a)) + '" r="' + (id === "rice" ? 4 : 6) + '" fill="' + (id === "rice" ? "#c45d87" : "#a84e28") + '"/>';
    }
    art += '<path d="M64 70 Q75 51 87 62 Q83 76 64 70Z" fill="#b34f7d"/><path d="M75 79 Q89 68 95 79 Q87 90 75 79Z" fill="#d06999"/>';
  } else if (id === "dosa") {
    art = plate + '<path d="M24 93 Q60 43 117 41 L130 66 Q82 81 42 112Z" fill="#c77c2c" stroke="#a45c20" stroke-width="2"/><path d="M24 93 Q60 43 117 41 L121 50 Q72 63 34 100Z" fill="#e9a94c"/><ellipse cx="112" cy="103" rx="14" ry="12" fill="#f9e6bd" stroke="#c7a477" stroke-width="3"/><ellipse cx="112" cy="103" rx="9" ry="7" fill="#f2d8a4"/>';
  } else if (id === "sandwich") {
    art = plate + '<g transform="rotate(-12 75 75)"><path d="M25 89 L81 35 L119 96Z" fill="#a75d2c"/><path d="M25 83 L81 29 L119 90Z" fill="#edbc70" stroke="#bf8040" stroke-width="3"/><path d="M25 89 L119 96 L115 102 L29 97Z" fill="#cb6894"/><path d="M34 98 L95 66 L118 115Z" fill="#d99348" stroke="#a76b31" stroke-width="3"/><path d="M40 94 L95 66 L108 93Z" fill="#f3ca88"/></g>';
  } else {
    art = '<ellipse cx="75" cy="128" rx="42" ry="9" fill="#c27e3d" opacity=".3"/><path d="M42 27 L108 27 L99 119 Q75 132 51 119Z" fill="#fff2cf" stroke="#cf9c62" stroke-width="3"/><path d="M46 50 L104 50 L97 116 Q75 127 53 116Z" fill="#ec9b26"/><ellipse cx="75" cy="50" rx="29" ry="7" fill="#ffbe45"/><path d="M84 51 L94 12 L112 8" stroke="#b0527e" stroke-width="5" fill="none"/><circle cx="44" cy="34" r="19" fill="#e48622" stroke="#ffd07c" stroke-width="4"/><path d="M44 18 V50 M28 34 H60 M33 23 L55 45 M33 45 L55 23" stroke="#ffd67a" stroke-width="2"/>';
  }
  return '<svg viewBox="0 0 150 150" aria-hidden="true">' + art + '</svg>';
}
function renderMenu() {
  const menu = byId("food-menu");
  menu.replaceChildren();
  const matches = matchingFoods(byId("menu-search").value);
  if (!matches.length) {
    menu.textContent = "No food items match your search.";
    return;
  }
  matches.forEach((food) => {
    const card = document.createElement("article");
    card.className = "food-card";
    const art = document.createElement("div");
    art.className = "food-art";
    art.style.setProperty("--food-bg", food.color);
    art.innerHTML = foodArt(food.id);
    const info = document.createElement("div");
    info.className = "food-info";
    const title = document.createElement("h3");
    title.textContent = food.name;
    const note = document.createElement("p");
    note.textContent = food.note;
    const bottom = document.createElement("div");
    bottom.className = "food-bottom";
    const price = document.createElement("strong");
    price.textContent = format(food.price);
    const add = document.createElement("button");
    add.type = "button";
    add.dataset.add = food.id;
    add.textContent = "Add to Cart";
    add.setAttribute("aria-label", "Add " + food.name + " to cart");
    add.addEventListener("click", () => addToCart(food.id));
    bottom.append(price, add);
    info.append(title, note, bottom);
    card.append(art, info);
    menu.append(card);
    if (window.VanillaTilt) {
  VanillaTilt.init(card, { max: 10, speed: 400 });
}
  });
}
function addToCart(id) {
  const food = foods.find((item) => item.id === id);
  if (!food) return;
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  byId("cart").dispatchEvent(new CustomEvent("itemAdded", { detail: { item: food.name } }));
  output("order-status", food.name + " added to your cart.");
}
function changeQuantity(id, delta) {
  const quantity = (cart.get(id) || 0) + delta;
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, quantity);
  renderCart();
}
function renderCart() {
  const list = byId("cart-items");
  list.replaceChildren();
  let subtotal = 0;
  cartQuantity = 0;
  cart.forEach((quantity, id) => {
    const food = foods.find((item) => item.id === id);
    const itemTotal = calculateTotal(food.price, quantity);
    subtotal += itemTotal;
    cartQuantity += quantity;
    const line = document.createElement("div");
    line.className = "cart-line";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = food.name;
    const price = document.createElement("small");
    price.textContent = format(food.price) + " each · " + format(itemTotal) + " subtotal";
    details.append(title, price);
    const controls = document.createElement("div");
    controls.className = "qty-controls";
    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease " + food.name);
    minus.addEventListener("click", () => changeQuantity(id, -1));
    const count = document.createElement("span");
    count.textContent = quantity;
    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase " + food.name);
    plus.addEventListener("click", () => changeQuantity(id, 1));
    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => { cart.delete(id); renderCart(); });
    controls.append(minus, count, plus, remove);
    line.append(details, controls);
    list.append(line);
  });
  if (!cart.size) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Your cart is empty. Add a food item to begin.";
    list.append(empty);
  }
  const discount = byId("discount-check").checked ? calculateDiscount(subtotal) : 0;
  // GST is calculated on the discounted subtotal.
  const gst = calculateGST(subtotal - discount);
  output("cart-count", cartQuantity + (cartQuantity === 1 ? " item" : " items"));
  output("subtotal", format(subtotal));
  output("discount", format(discount));
  output("gst", format(gst));
  output("total", format(subtotal - discount + gst));
}
byId("menu-search").addEventListener("input", renderMenu);
byId("discount-check").addEventListener("change", renderCart);
byId("place-order").addEventListener("click", () => {
  if (!cartQuantity) {
    output("order-status", "Add at least one food item before placing an order.");
    return;
  }
  const name = prompt("Enter your name for the order:");
  if (name === null || !name.trim()) {
    output("order-status", "Order cancelled. Your cart is unchanged.");
    return;
  }
  if (!confirm("Place this demo order for " + name.trim() + "?")) {
    output("order-status", "Order cancelled. Your cart is unchanged.");
    return;
  }
  const orderId = Date.now().toString().slice(-6);
  document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { orderId: orderId, status: "Success", customer: name.trim() } }));
  cart.clear();
  byId("discount-check").checked = false;
  renderCart();
  output("order-status", "Demo order " + orderId + " placed for " + name.trim() + ".");
  alert("Order placed successfully! Thank you, " + name.trim() + ".");
});
byId("nav-toggle").addEventListener("click", () => {
  const open = byId("nav-toggle").getAttribute("aria-expanded") !== "true";
  byId("nav-toggle").setAttribute("aria-expanded", String(open));
  byId("navigation").classList.toggle("open", open);
});
byId("navigation").querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    byId("nav-toggle").setAttribute("aria-expanded", "false");
    byId("navigation").classList.remove("open");
  });
});
renderMenu();
renderCart();
// LIBRARY 1: Typewriter.js

if (typeof Typewriter !== "undefined") {
  new Typewriter("#typewriter", {
    strings: [
      "Welcome to Campus Canteen!",
      "Order Your Favourite Food!",
      "Fresh Food, Happy Campus!"
    ],
    autoStart: true,
    loop: true,
    delay: 60,
    deleteSpeed: 35,
    pauseFor: 1800
  });
} else {
  document.getElementById("typewriter").textContent =
    "Welcome to Campus Canteen!";
}
// LIBRARY 2: Particles.js

if (typeof particlesJS === "function") {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 45,
        density: {
          enable: true,
          value_area: 800
        }
      },

      color: {
        value: "#ffc4dc"
      },

      shape: {
        type: "circle"
      },

      opacity: {
        value: 0.6
      },

      size: {
        value: 3,
        random: true
      },

      line_linked: {
        enable: true,
        distance: 140,
        color: "#ffc4dc",
        opacity: 0.35,
        width: 1
      },

      move: {
        enable: true,
        speed: 2
      }
    },

    interactivity: {
      detect_on: "canvas",

      events: {
        onhover: {
          enable: true,
          mode: "repulse"
        },

        onclick: {
          enable: true,
          mode: "push"
        },

        resize: true
      },

      modes: {
        repulse: {
          distance: 100
        },

        push: {
          particles_nb: 4
        }
      }
    },

    retina_detect: true
  });
}
