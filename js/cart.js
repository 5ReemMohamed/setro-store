document.addEventListener("DOMContentLoaded", function () {
  const cartProducts = document.getElementById("cartProducts");
  const cartContent = document.getElementById("cartContent");
  const emptyCart = document.getElementById("emptyCart");
  const cartCount = document.getElementById("cartCount");
  const summaryCount = document.getElementById("summaryCount");
  const cartTotal = document.getElementById("cartTotal");
  const confirmOrder = document.getElementById("confirmOrder");
  let cart = [];
  function loadCart() {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          cart = parsedCart;
        } else {
          cart = [];
        }
      } else {
        cart = [];
      }
    } catch (error) {
      cart = [];
    }
  }
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  function formatPrice(price) {
    return Number(price).toLocaleString("ar-SA");
  }
  function updateCart() {
    loadCart();
    if (!cartProducts) {
      return;
    }
    if (cart.length === 0) {
      cartProducts.innerHTML = "";
      if (cartContent) {
        cartContent.style.display = "none";
      }
      if (emptyCart) {
        emptyCart.classList.add("show");
      }
      if (cartCount) {
        cartCount.textContent = "0 منتجات";
      }
      if (summaryCount) {
        summaryCount.textContent = "0";
      }
      if (cartTotal) {
        cartTotal.textContent = "0";
      }
      return;
    }
    if (cartContent) {
      cartContent.style.display = "block";
    }
    if (emptyCart) {
      emptyCart.classList.remove("show");
    }
    let totalQuantity = 0;
    let totalPrice = 0;
    cart.forEach(function (product) {
      totalQuantity += Number(product.quantity || 0);
      totalPrice += Number(product.price || 0) * Number(product.quantity || 0);
    });
    cartProducts.innerHTML = cart
      .map(function (product, index) {
        const quantity = Number(product.quantity || 1);
        const price = Number(product.price || 0);
        const itemTotal = price * quantity;
        return ` <div class="cart-product" data-index="${index}" > <div class="cart-product-image"> <img src="${product.image}" alt="${product.name}" > </div> <div class="cart-product-info"> <h3> ${product.name} </h3> ${product.description ? `<p>${product.description}</p>` : ""} <div class="cart-product-price"> <span> ${formatPrice(price)} </span> <small> ر.س </small> </div> <div class="cart-product-bottom"> <div class="quantity-control"> <button type="button" class="quantity-btn decrease" data-index="${index}" aria-label="تقليل الكمية" > <i class="fas fa-minus"></i> </button> <span class="quantity"> ${quantity} </span> <button type="button" class="quantity-btn increase" data-index="${index}" aria-label="زيادة الكمية" > <i class="fas fa-plus"></i> </button> </div> <div class="item-total"> <span> ${formatPrice(itemTotal)} </span> <small> ر.س </small> </div> <button type="button" class="remove-product" data-index="${index}" aria-label="حذف المنتج" > <i class="fas fa-trash"></i> </button> </div> </div> </div> `;
      })
      .join("");
    if (cartCount) {
      cartCount.textContent = `${totalQuantity} منتجات`;
    }
    if (summaryCount) {
      summaryCount.textContent = totalQuantity;
    }
    if (cartTotal) {
      cartTotal.textContent = formatPrice(totalPrice);
    }
    attachCartEvents();
  }
  function attachCartEvents() {
    const increaseButtons = document.querySelectorAll(".quantity-btn.increase");
    const decreaseButtons = document.querySelectorAll(".quantity-btn.decrease");
    const removeButtons = document.querySelectorAll(".remove-product");
    increaseButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(this.dataset.index);
        if (!cart[index]) {
          return;
        }
        cart[index].quantity = Number(cart[index].quantity || 0) + 1;
        saveCart();
        updateCart();
      });
    });
    decreaseButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(this.dataset.index);
        if (!cart[index]) {
          return;
        }
        const quantity = Number(cart[index].quantity || 1);
        if (quantity > 1) {
          cart[index].quantity = quantity - 1;
        } else {
          cart.splice(index, 1);
        }
        saveCart();
        updateCart();
      });
    });
    removeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(this.dataset.index);
        if (!cart[index]) {
          return;
        }
        cart.splice(index, 1);
        saveCart();
        updateCart();
      });
    });
  }
  if (confirmOrder) {
    confirmOrder.addEventListener("click", function () {
      loadCart();
      if (cart.length === 0) {
        return;
      }
      let message = `مرحباً Setro Store 🌸 أرغب في تأكيد الطلب: `;
      let totalPrice = 0;
      let totalQuantity = 0;
      cart.forEach(function (product, index) {
        const quantity = Number(product.quantity || 1);
        const price = Number(product.price || 0);
        const itemTotal = price * quantity;
        totalPrice += itemTotal;
        totalQuantity += quantity;
        message += `${index + 1}. ${product.name} السعر: ${formatPrice(price)} ر.س الكمية: ${quantity} الإجمالي: ${formatPrice(itemTotal)} ر.س `;
      });
      message += `عدد المنتجات: ${totalQuantity} الإجمالي الكلي: ${formatPrice(totalPrice)} ر.س أرجو تأكيد الطلب، شكراً 🌸`;
      const whatsappNumber = "201023458735";
      const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);
      window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
  }
  updateCart();
  const currentYear = document.getElementById("currentYear");
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
if (confirmOrder) {
  confirmOrder.addEventListener("click", function () {
    loadCart();

    if (cart.length === 0) {
      return;
    }

    let message = `مرحباً Setro Store 🌸

أرغب في تأكيد الطلب:

`;

    let totalPrice = 0;
    let totalQuantity = 0;

    cart.forEach(function (product, index) {
      const quantity = Number(product.quantity || 1);
      const price = Number(product.price || 0);
      const itemTotal = price * quantity;

      totalPrice += itemTotal;
      totalQuantity += quantity;

      message += `${index + 1}. ${product.name}
السعر: ${formatPrice(price)} ر.س
الكمية: ${quantity}
الإجمالي: ${formatPrice(itemTotal)} ر.س

`;
    });

    message += `عدد المنتجات: ${totalQuantity}
الإجمالي الكلي: ${formatPrice(totalPrice)} ر.س

أرجو تأكيد الطلب، شكراً 🌸`;

    const whatsappNumber = "201023458735";

    const whatsappURL =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    cart = [];

    saveCart();

    updateCart();
  });
}


});
