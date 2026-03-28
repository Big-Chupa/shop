const products = [
  {
    id: 1,
    name: "Classic Sneakers",
    price: 59.99,
    short: "Comfortable sneakers perfect for daily wear.",
    long: "These classic sneakers are made with breathable fabric and durable soles, offering all-day comfort and style. Ideal for casual outings and light sports.",
    img: "https://images.unsplash.com/photo-1759542890353-35f5568c1c90?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Leather Backpack",
    price: 89.5,
    short: "A sleek leather backpack for everyday use.",
    long: "Crafted from premium leather, this backpack combines functionality with elegance. Features multiple compartments and padded straps for extra comfort.",
    img: "https://images.unsplash.com/photo-1549943872-f7ff0b2b51be?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Smartwatch Pro",
    price: 129.99,
    short: "Track fitness, calls, and notifications easily.",
    long: "Stay connected with the Smartwatch Pro. Includes heart-rate monitoring, GPS tracking, and seamless phone integration. Perfect for fitness enthusiasts and professionals.",
    img: "https://images.unsplash.com/photo-1754330895582-b2e65c630f7a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Wireless Headphones",
    price: 74.99,
    short: "Noise-cancelling headphones with rich sound.",
    long: "Experience premium audio quality with deep bass and clear highs. These wireless headphones feature active noise cancellation and up to 30 hours of playtime.",
    img: "https://images.unsplash.com/photo-1491927570842-0261e477d937?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Classic Sneakers",
    price: 59.99,
    short: "Comfortable sneakers perfect for daily wear.",
    long: "These classic sneakers are made with breathable fabric and durable soles, offering all-day comfort and style. Ideal for casual outings and light sports.",
    img: "https://images.unsplash.com/photo-1726317219474-7f8a98b53743?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    name: "Leather Backpack",
    price: 89.5,
    short: "A sleek leather backpack for everyday use.",
    long: "Crafted from premium leather, this backpack combines functionality with elegance. Features multiple compartments and padded straps for extra comfort.",
    img: "https://plus.unsplash.com/premium_photo-1661497555465-93a250c0bbf1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Smartwatch Pro",
    price: 129.99,
    short: "Track fitness, calls, and notifications easily.",
    long: "Stay connected with the Smartwatch Pro. Includes heart-rate monitoring, GPS tracking, and seamless phone integration. Perfect for fitness enthusiasts and professionals.",
    img: "https://images.unsplash.com/photo-1718309602791-8f3cc83840b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNtYXJ0JTIwd2F0Y2glMjBwcm98ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 8,
    name: "Wireless Headphones",
    price: 74.99,
    short: "Noise-cancelling headphones with rich sound.",
    long: "Experience premium audio quality with deep bass and clear highs. These wireless headphones feature active noise cancellation and up to 30 hours of playtime.",
    img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww",
  },
  {
    id: 9,
    name: "Classic Sneakers",
    price: 59.99,
    short: "Comfortable sneakers perfect for daily wear.",
    long: "These classic sneakers are made with breathable fabric and durable soles, offering all-day comfort and style. Ideal for casual outings and light sports.",
    img: "https://images.unsplash.com/photo-1695552836569-52a10c34d5ca?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 10,
    name: "Leather Backpack",
    price: 89.5,
    short: "A sleek leather backpack for everyday use.",
    long: "Crafted from premium leather, this backpack combines functionality with elegance. Features multiple compartments and padded straps for extra comfort.",
    img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 11,
    name: "Smartwatch Pro",
    price: 129.99,
    short: "Track fitness, calls, and notifications easily.",
    long: "Stay connected with the Smartwatch Pro. Includes heart-rate monitoring, GPS tracking, and seamless phone integration. Perfect for fitness enthusiasts and professionals.",
    img: "https://images.unsplash.com/photo-1669480380743-f76990b9bc44?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNtYXJ0JTIwd2F0Y2glMjBwcm98ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 12,
    name: "Wireless Headphones",
    price: 74.99,
    short: "Noise-cancelling headphones with rich sound.",
    long: "Experience premium audio quality with deep bass and clear highs. These wireless headphones feature active noise cancellation and up to 30 hours of playtime.",
    img: "https://images.unsplash.com/photo-1612465289702-7c84b5258fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww",
  },
  {
    id: 13,
    name: "Classic Sneakers",
    price: 59.99,
    short: "Comfortable sneakers perfect for daily wear.",
    long: "These classic sneakers are made with breathable fabric and durable soles, offering all-day comfort and style. Ideal for casual outings and light sports.",
    img: "https://images.unsplash.com/photo-1695552836616-37fd42c5d8e9?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 14,
    name: "Leather Backpack",
    price: 89.5,
    short: "A sleek leather backpack for everyday use.",
    long: "Crafted from premium leather, this backpack combines functionality with elegance. Features multiple compartments and padded straps for extra comfort.",
    img: "https://images.unsplash.com/photo-1624687751372-25f9e6f08e46?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 15,
    name: "Smartwatch Pro",
    price: 129.99,
    short: "Track fitness, calls, and notifications easily.",
    long: "Stay connected with the Smartwatch Pro. Includes heart-rate monitoring, GPS tracking, and seamless phone integration. Perfect for fitness enthusiasts and professionals.",
    img: "https://images.unsplash.com/photo-1676554565987-524692127b1a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnQlMjB3YXRjaCUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
  },
];


      let cart = loadCart();

      // Elements
      const featuredGrid = document.getElementById("featuredGrid");
      const shopGrid = document.getElementById("shopGrid");
      const cartCount = document.getElementById("cartCount");
      const cartDrawer = document.getElementById("cartDrawer");
      const cartBody = document.getElementById("cartBody");
      const cartTotal = document.getElementById("cartTotal");
      const modalBackdrop = document.getElementById("modalBackdrop");
      const modalImg = document.getElementById("modalImg");
      const modalTitle = document.getElementById("modalTitle");
      const modalPrice = document.getElementById("modalPrice");
      const modalDesc = document.getElementById("modalDesc");
      const modalAdd = document.getElementById("modalAdd");
      const cartBtn = document.getElementById("cartBtn");
      const scrollTopBtn = document.getElementById("scrollTopBtn");

      // --------------------
      // Init render
      // --------------------
      renderFeatured();
      renderShop();
      refreshCartUI();
      setupHamburger();
      setupScrollAnimations();
      setupScrollTop();

      // --------------------
      // Renderers
      // --------------------
      function renderFeatured() {
        const items = products.slice(0, 8);
        featuredGrid.innerHTML = items
          .map(
            (p) => `
        <article class="card reveal">
          <img src="${p.img}" alt="${escapeHtml(p.name)}">
          <div class="card-body">
            <div class="card-title">${escapeHtml(p.name)}</div>
            <div class="card-desc">${escapeHtml(p.short)}</div>
            <div class="card-line">
              <div class="price">$${p.price.toFixed(2)}</div>
              <div class="card-actions">
                <button class="small-btn add" onclick="addToCart(${
                  p.id
                })">Add</button>
                <button class="small-btn view" onclick="openModal(${
                  p.id
                })">View</button>
              </div>
            </div>
          </div>
        </article>
      `
          )
          .join("");
      }

      function renderShop() {
        shopGrid.innerHTML = products
          .map(
            (p) => `
        <article class="card reveal">
          <img src="${p.img}" alt="${escapeHtml(p.name)}">
          <div class="card-body">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div class="card-title">${escapeHtml(p.name)}</div>
              <div class="price">$${p.price.toFixed(2)}</div>
            </div>
            <div class="card-desc">${escapeHtml(p.short)}</div>
            <div class="card-actions">
              <button class="small-btn add" onclick="addToCart(${
                p.id
              })">Add to cart</button>
              <button class="small-btn view" onclick="openModal(${
                p.id
              })">View details</button>
            </div>
          </div>
        </article>
      `
          )
          .join("");
      }

      // --------------------
      // Cart logic
      // --------------------
      function addToCart(id, qty = 1) {
        const prod = products.find((p) => p.id === id);
        if (!prod) return;
        const found = cart.find((i) => i.id === id);
        if (found) {
          found.qty += qty;
        } else {
          cart.push({
            id: prod.id,
            name: prod.name,
            price: prod.price,
            qty,
            img: prod.img,
          });
        }
        saveCart();
        refreshCartUI();
        // small pop
        cartBtn.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.06)" },
            { transform: "scale(1)" },
          ],
          { duration: 220 }
        );
      }

      function removeFromCart(id) {
        cart = cart.filter((i) => i.id !== id);
        saveCart();
        refreshCartUI();
      }
      function changeQty(id, qty) {
        const it = cart.find((i) => i.id === id);
        if (!it) return;
        it.qty = qty;
        if (it.qty < 1) removeFromCart(id);
        saveCart();
        refreshCartUI();
      }

      function refreshCartUI() {
        const totalItems = cart.reduce((s, i) => s + i.qty, 0);
        cartCount.textContent = totalItems;

        if (cart.length === 0) {
          cartBody.innerHTML =
            '<div style="color:#94a3b8;padding:18px">Your cart is empty — add some items.</div>';
        } else {
          cartBody.innerHTML = cart
            .map((item) => {
              const lineTotal = (item.price * item.qty).toFixed(2);
              return `
            <div class="cart-item">
              <img src="${item.img}" alt="${escapeHtml(item.name)}">
              <div class="cart-meta">
                <h4>${escapeHtml(item.name)}</h4>
                <div style="color:var(--muted)">$${item.price.toFixed(
                  2
                )} each — <strong>$${lineTotal}</strong></div>
                <div class="qty-controls">
                  <button onclick="changeQty(${item.id}, ${
                item.qty - 1
              })">-</button>
                  <div style="min-width:34px;text-align:center;border:1px solid #eef2ff;padding:6px;border-radius:8px">${
                    item.qty
                  }</div>
                  <button onclick="changeQty(${item.id}, ${
                item.qty + 1
              })">+</button>
                  <button style="margin-left:auto;background:transparent;border:0;color:#ef4444;cursor:pointer" onclick="removeFromCart(${
                    item.id
                  })">Remove</button>
                </div>
              </div>
            </div>
          `;
            })
            .join("");
        }

        const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);
        cartTotal.textContent = `$${totalAmount.toFixed(2)}`;
      }

      function clearCart() {
        if (confirm("Clear all items from your cart?")) {
          cart = [];
          saveCart();
          refreshCartUI();
          closeCart();
        }
      }
      function checkout() {
        if (cart.length === 0) {
          alert("Your cart is empty.");
          return;
        }
        alert(
          "Checkout: " +
            cart.reduce((s, i) => s + i.qty, 0) +
            " items — total " +
            cartTotal.textContent
        );
        cart = [];
        saveCart();
        refreshCartUI();
        closeCart();
      }

      function openCart() {
        cartDrawer.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
      }
      function closeCart() {
        cartDrawer.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
      }

      cartBtn.addEventListener("click", () => {
        if (cartDrawer.classList.contains("open")) closeCart();
        else openCart();
      });

      // --------------------
      // Modal (details)
      // --------------------
      let modalProductId = null;
      function openModal(id) {
        const p = products.find((x) => x.id === id);
        if (!p) return;
        modalProductId = id;
        modalImg.src = p.img;
        modalTitle.textContent = p.name;
        modalPrice.textContent = `$${p.price.toFixed(2)}`;
        modalDesc.textContent = p.long;
        modalAdd.onclick = () => {
          addToCart(id);
          closeModal();
          openCart();
        };
        modalBackdrop.classList.add("show");
      }
      function closeModal() {
        modalBackdrop.classList.remove("show");
        modalProductId = null;
      }
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });

      // --------------------
      // Hamburger & mobile nav
      // --------------------
      function setupHamburger() {
        const hamburger = document.getElementById("hamburger");
        const mobileNav = document.getElementById("mobileNav");
        let open = false;
        hamburger.addEventListener("click", () => {
          open = !open;
          mobileNav.classList.toggle("show", open);
          hamburger.classList.toggle("open", open);
          const spans = hamburger.querySelectorAll("span");
          if (open) {
            spans[0].style.transform = "translateY(6px) rotate(45deg)";
            spans[1].style.opacity = "0";
            spans[2].style.transform = "translateY(-6px) rotate(-45deg)";
          } else {
            spans[0].style.transform = "";
            spans[1].style.opacity = "";
            spans[2].style.transform = "";
          }
        });
      }
      function mobileNavClick(e, id) {
        e.preventDefault();
        document.getElementById(id).scrollIntoView({ behavior: "smooth" });
        document.getElementById("mobileNav").classList.remove("show");
        const hamburger = document.getElementById("hamburger");
        hamburger.classList.remove("open");
        const spans = hamburger.querySelectorAll("span");
        spans[0].style.transform = "";
        spans[1].style.opacity = "";
        spans[2].style.transform = "";
      }

      // --------------------
      // Scroll reveal animations (re-trigger)
      // --------------------
      function setupScrollAnimations() {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
              } else {
                entry.target.classList.remove("visible");
              }
            });
          },
          { threshold: 0.18 }
        );
        document
          .querySelectorAll(".reveal")
          .forEach((el) => observer.observe(el));
        document
          .querySelectorAll(".card.reveal")
          .forEach((el) => observer.observe(el));
      }

      // --------------------
      // Scroll-to-top button logic (show after 100px) - matches easing
      // --------------------
      function setupScrollTop() {
        const btn = document.getElementById("scrollTopBtn");
        window.addEventListener("scroll", () => {
          if (window.scrollY > 100) btn.classList.add("show");
          else btn.classList.remove("show");
        });
        btn.addEventListener("click", () =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        );
      }

      // --------------------
      // Utils (persistence etc.)
      // --------------------
      function saveCart() {
        localStorage.setItem("bc_cart_v1", JSON.stringify(cart));
      }
      function loadCart() {
        try {
          const raw = localStorage.getItem("bc_cart_v1");
          return raw ? JSON.parse(raw) : [];
        } catch (e) {
          return [];
        }
      }
      function escapeHtml(str) {
        return String(str)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;");
      }
      function applyCoupon() {
        alert("Coupon CHUPA15 applied at checkout!");
      }
      function goHome(e) {
        e && e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      function scrollToSection(e, id) {
        e && e.preventDefault();
        document.getElementById(id).scrollIntoView({ behavior: "smooth" });
      }

      // --------------------
      // Initial render helpers (call after functions defined)
      // --------------------
      // already called above: renderFeatured(), renderShop(), refreshCartUI(), setupHamburger(), setupScrollAnimations(), setupScrollTop();
