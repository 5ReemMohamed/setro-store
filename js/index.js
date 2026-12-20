document.addEventListener("DOMContentLoaded", function () {
  const heroImage = document.getElementById("heroSliderImage");

  if (heroImage) {

    const heroImages = [
      "../images/ramadan.jpg",
      "../images/eid.jpg",
      "../images/party.jpg",
      "../images/envelopes.jpg",
      "../images/toys.jpg",
    ];

    let currentImage = 0;

    setInterval(function () {

      heroImage.classList.add("changing");

      setTimeout(function () {

        currentImage = (currentImage + 1) % heroImages.length;

        heroImage.src = heroImages[currentImage];

        heroImage.classList.remove("changing");

      }, 500);

    }, 4000);

  }

  const mainHeader = document.querySelector(".main-header");

  if (mainHeader) {
    const updateHeaderOnScroll = function () {
      // حدّان مختلفان حتى لا يهتز الهيدر عند نقطة التحول
      if (window.scrollY > 60) {
        mainHeader.classList.add("scrolled");
      } else if (window.scrollY < 10) {
        mainHeader.classList.remove("scrolled");
      }
    };

    updateHeaderOnScroll();
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
  }

  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const sideMenu = document.getElementById("sideMenu");
  const menuOverlay = document.getElementById("menuOverlay");
  const closeMenu = document.getElementById("closeMenu");

  function openMenu() {
    if (!sideMenu || !menuOverlay || !mobileMenuToggle) return;

    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.classList.add("menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "true");
  }

  function closeSideMenu() {
    if (!sideMenu || !menuOverlay || !mobileMenuToggle) return;

    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", openMenu);
  }

  if (closeMenu) {
    closeMenu.addEventListener("click", closeSideMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener("click", closeSideMenu);
  }

  if (sideMenu) {
    sideMenu.addEventListener("click", function (event) {
      const choice = event.target.closest("a, .side-nav-link, [data-category]");

      if (!choice || !sideMenu.contains(choice)) return;

      // عناصر فتح القوائم الفرعية لا تغلق المنيو
      if (choice.matches("[data-bs-toggle], [aria-haspopup], [aria-expanded]")) return;

      closeSideMenu();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSideMenu();
    }
  });


 

  const productButtons =
    document.querySelectorAll(".product-order-btn");

  const productNameInput =
    document.getElementById("productName");

  const selectedProductName =
    document.getElementById("selectedProductName");

  const orderForm =
    document.getElementById("orderForm");

  const whatsappSubmit =
    document.getElementById("whatsappSubmit");


  productButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const productName =
        button.getAttribute("data-product") || "";

      if (productNameInput) {
        productNameInput.value = productName;
      }

      if (selectedProductName) {
        selectedProductName.textContent =
          productName || "المنتج";
      }

    });

  });


  if (orderForm) {

    orderForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const customerNameElement =
        document.getElementById("customerName");

      const productNameElement =
        document.getElementById("productName");

      const addressElement =
        document.getElementById("customerAddress");


      if (
        !customerNameElement ||
        !productNameElement ||
        !addressElement
      ) {
        return;
      }


      const customerName =
        customerNameElement.value.trim();

      const productName =
        productNameElement.value.trim();

      const address =
        addressElement.value.trim();


      if (
        !customerName ||
        !productName ||
        !address
      ) {
        return;
      }


      const whatsappNumber =
        "201023458735";


      const message =
`مرحباً Setro Store 🌸

أرغب في الطلب:

👤 الاسم: ${customerName}

🛍️ المنتج: ${productName}

📍 العنوان: ${address}

أرجو التأكيد، شكراً!`;


      const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


      if (!whatsappSubmit) {

        window.open(
          whatsappURL,
          "_blank",
          "noopener,noreferrer"
        );

        orderForm.reset();

        return;
      }


      const originalContent =
        whatsappSubmit.innerHTML;


      whatsappSubmit.disabled = true;


      whatsappSubmit.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        <span>جارٍ الإرسال...</span>
      `;


      setTimeout(function () {

        window.open(
          whatsappURL,
          "_blank",
          "noopener,noreferrer"
        );


        whatsappSubmit.disabled = false;

        whatsappSubmit.innerHTML =
          originalContent;


        orderForm.reset();


        const modalElement =
          document.getElementById("orderModal");


        if (
          modalElement &&
          typeof bootstrap !== "undefined" &&
          bootstrap.Modal
        ) {

          const modal =
            bootstrap.Modal.getInstance(
              modalElement
            );

          if (modal) {
            modal.hide();
          }

        }


        if (productNameInput) {
          productNameInput.value = "";
        }


        if (selectedProductName) {
          selectedProductName.textContent =
            "المنتج";
        }


      }, 600);

    });

  }


  

  const faqItems =
    document.querySelectorAll(".faq-item");


  faqItems.forEach(function (item) {

    const button =
      item.querySelector(".faq-question");


    if (!button) return;


    button.addEventListener("click", function () {

      const isActive =
        item.classList.contains("active");


      faqItems.forEach(function (faq) {

        faq.classList.remove("active");


        const faqButton =
          faq.querySelector(".faq-question");


        if (faqButton) {

          faqButton.setAttribute(
            "aria-expanded",
            "false"
          );

        }

      });


      if (!isActive) {

        item.classList.add("active");

        button.setAttribute(
          "aria-expanded",
          "true"
        );

      }

    });

  });


  

  const track =
    document.getElementById("testimonialTrack");

  const nextBtn =
    document.getElementById("nextTestimonial");

  const prevBtn =
    document.getElementById("prevTestimonial");

  const dots =
    document.querySelectorAll(".testimonial-dot");

  const slides =
    document.querySelectorAll(".testimonial-slide");


  let current = 0;

  const total = slides.length;

  let autoPlay = null;


  function updateSlider() {

    if (!track || total === 0) {
      return;
    }


    track.style.transform =
      `translateX(-${current * 100}%)`;


    dots.forEach(function (dot, index) {

      if (index === current) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }

    });

  }


  function nextSlide() {

    if (total === 0) {
      return;
    }


    current++;


    if (current >= total) {
      current = 0;
    }


    updateSlider();

  }


  function previousSlide() {

    if (total === 0) {
      return;
    }


    current--;


    if (current < 0) {
      current = total - 1;
    }


    updateSlider();

  }


  function startAutoPlay() {

    if (!track || total <= 1) {
      return;
    }


    autoPlay = setInterval(function () {
      nextSlide();
    }, 5000);

  }


  function restartAutoPlay() {

    if (autoPlay) {
      clearInterval(autoPlay);
    }

    startAutoPlay();

  }


  if (nextBtn) {

    nextBtn.addEventListener("click", function () {

      nextSlide();
      restartAutoPlay();

    });

  }


  if (prevBtn) {

    prevBtn.addEventListener("click", function () {

      previousSlide();
      restartAutoPlay();

    });

  }


  dots.forEach(function (dot) {

    dot.addEventListener("click", function () {

      const slideIndex =
        Number(
          dot.getAttribute("data-slide")
        );


      if (!Number.isNaN(slideIndex)) {

        current = slideIndex;

        updateSlider();

        restartAutoPlay();

      }

    });

  });


  if (track && total > 0) {

    updateSlider();
    startAutoPlay();

  }


   

  const whatsappBtn =
    document.getElementById("whatsappBtn");


  if (whatsappBtn) {

    whatsappBtn.addEventListener("click", function () {

      const phoneNumber =
        "201023458735";


      const message =
        "مرحباً Setro store! 🌸\n\n" +
        "أريد الاستفسار عن منتجاتكم";


      const whatsappURL =
        "https://wa.me/" +
        phoneNumber +
        "?text=" +
        encodeURIComponent(message);


      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

    });

  }


 

  const productSwipers =
    document.querySelectorAll(".product-image-swiper");


  if (
    typeof Swiper !== "undefined" &&
    productSwipers.length > 0
  ) {

    productSwipers.forEach(function (swiperEl) {

      const nextElement =
        swiperEl.querySelector(".product-swiper-next");

      const prevElement =
        swiperEl.querySelector(".product-swiper-prev");

      const paginationElement =
        swiperEl.querySelector(".product-swiper-pagination");


      new Swiper(swiperEl, {

        slidesPerView: 1,

        spaceBetween: 0,

        loop: true,

        navigation: {
          nextEl: nextElement,
          prevEl: prevElement
        },

        pagination: {
          el: paginationElement,
          clickable: true
        },

        touchRatio: 1,

        grabCursor: true

      });

    });

  }


   

  const backToTop =
    document.getElementById("backToTop");


  if (backToTop) {

    window.addEventListener(
      "scroll",
      function () {

        if (window.scrollY > 400) {

          backToTop.classList.add("show");

        } else {

          backToTop.classList.remove("show");

        }

      },
      {
        passive: true
      }
    );


    backToTop.addEventListener("click", function () {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


 

  const rows =
    document.querySelectorAll(".category-row");


  rows.forEach(function (row, index) {

    const image =
      row.querySelector(".category-image-wrapper");

    const content =
      row.querySelector(".category-content");


    if (!image || !content) {
      return;
    }


    if (index % 2 === 0) {

      image.setAttribute(
        "data-aos",
        "fade-left"
      );

      content.setAttribute(
        "data-aos",
        "fade-right"
      );

    } else {

      image.setAttribute(
        "data-aos",
        "fade-right"
      );

      content.setAttribute(
        "data-aos",
        "fade-left"
      );

    }

  });


 

  const productsSliderElement =
    document.querySelector(".products-slider");


  if (
    typeof Swiper !== "undefined" &&
    productsSliderElement
  ) {

    new Swiper(
      productsSliderElement,
      {

        slidesPerView: 4,

        spaceBetween: 24,

        loop: true,

        navigation: {

          nextEl: ".products-next",

          prevEl: ".products-prev"

        },

        breakpoints: {

          0: {

            slidesPerView: 1,

            spaceBetween: 15

          },

          576: {

            slidesPerView: 2,

            spaceBetween: 20

          },

          992: {

            slidesPerView: 3,

            spaceBetween: 22

          },

          1200: {

            slidesPerView: 4,

            spaceBetween: 24

          }

        }

      }
    );

  }


   

  const categoriesSwiperElement =
    document.querySelector(".categories-swiper");

  if (typeof Swiper !== "undefined" && categoriesSwiperElement) {

    const categoriesWrapper =
      categoriesSwiperElement.querySelector(".swiper-wrapper");

    // نكرر الكروت مرة واحدة لأن 5 كروت لا تكفي للـ loop على الشاشات الكبيرة
    Array.from(categoriesWrapper.children).forEach(function (slide) {
      categoriesWrapper.appendChild(slide.cloneNode(true));
    });

    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    new Swiper(categoriesSwiperElement, {
      slidesPerView: 1.3,
      spaceBetween: 15,
      loop: true,
      speed: 700,
      grabCursor: true,
      autoplay: reduceMotion
        ? false
        : {
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
      breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3, spaceBetween: 22 },
        1200: { slidesPerView: 4, spaceBetween: 24 }
      }
    });

  }


  const categoryLinks =
    document.querySelectorAll("[data-category]:not(.product-item)");

  const productsGrid =
    document.getElementById("productsGrid");

  const products =
    Array.from(
      document.querySelectorAll(".product-item")
    );

  const resultsCount =
    document.getElementById("resultsCount");

  const productsTitle =
    document.getElementById("productsTitle");

  const breadcrumbCategory =
    document.getElementById("breadcrumbCategory");

  const noProducts =
    document.getElementById("noProducts");

  const sortProducts =
    document.getElementById("sortProducts");


  categoryLinks.forEach(function (link) {

    link.addEventListener("click", function (e) {

      e.preventDefault();


      const selectedCategory =
        this.dataset.category;


      const selectedTitle =
        this.dataset.title ||
        "جميع المنتجات";


      categoryLinks.forEach(function (item) {

        item.classList.remove("active");

      });


      this.classList.add("active");


      let visibleProducts = 0;


      products.forEach(function (product) {

        const productCategory =
          product.dataset.category;


        if (
          selectedCategory ===
          "all"
        ) {

          product.classList.remove("hidden");

          visibleProducts++;

        }

        else if (
          productCategory ===
          selectedCategory
        ) {

          product.classList.remove("hidden");

          visibleProducts++;

        }

        else {

          product.classList.add("hidden");

        }

      });


      if (productsTitle) {

        productsTitle.textContent =
          selectedTitle;

      }


      if (breadcrumbCategory) {

        breadcrumbCategory.textContent =
          selectedTitle;

      }


      if (resultsCount) {

        if (
          selectedCategory ===
          "all"
        ) {

          resultsCount.textContent =
            `عرض ${visibleProducts} من ${products.length} منتجات`;

        } else {

          resultsCount.textContent =
            `عرض ${visibleProducts} من المنتجات`;

        }

      }


      if (noProducts) {

        if (visibleProducts === 0) {

          noProducts.classList.add("show");

        } else {

          noProducts.classList.remove("show");

        }

      }


      if (productsGrid) {

        productsGrid.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  if (sortProducts) {

    sortProducts.addEventListener("change", function () {

      const sortValue =
        this.value;


      let sortedProducts =
        [...products];


      if (
        sortValue ===
        "latest"
      ) {

        sortedProducts.sort(
          function (a, b) {

            return (
              Number(
                a.dataset.order || 0
              ) -
              Number(
                b.dataset.order || 0
              )
            );

          }
        );

      }

      else if (
        sortValue ===
        "price-low"
      ) {

        sortedProducts.sort(
          function (a, b) {

            return (
              Number(
                a.dataset.price || 0
              ) -
              Number(
                b.dataset.price || 0
              )
            );

          }
        );

      }

      else if (
        sortValue ===
        "price-high"
      ) {

        sortedProducts.sort(
          function (a, b) {

            return (
              Number(
                b.dataset.price || 0
              ) -
              Number(
                a.dataset.price || 0
              )
            );

          }
        );

      }

      else if (
        sortValue ===
        "name"
      ) {

        sortedProducts.sort(
          function (a, b) {

            const nameA =
              a.dataset.name || "";

            const nameB =
              b.dataset.name || "";


            return nameA.localeCompare(
              nameB,
              "ar"
            );

          }
        );

      }


      if (productsGrid) {

        sortedProducts.forEach(function (product) {

          productsGrid.appendChild(product);

        });

      }

    });

  }


  

  const urlParams =
    new URLSearchParams(
      window.location.search
    );

  const urlCategory =
    urlParams.get("category");


  if (
    urlCategory &&
    products.length > 0
  ) {

    const targetCategory =
      Array.from(categoryLinks).find(
        function (link) {

          return (
            link.dataset.category ===
            urlCategory
          );

        }
      );


    if (targetCategory) {

      setTimeout(function () {

        targetCategory.click();

      }, 100);

    }

  }

 

  const mainImage =
    document.getElementById("mainProductImage");

  const thumbnails =
    document.querySelectorAll(".thumbnail");

  const galleryPrev =
    document.getElementById("galleryPrev");

  const galleryNext =
    document.getElementById("galleryNext");

  const thumbnailPrev =
    document.getElementById("thumbnailPrev");

  const thumbnailNext =
    document.getElementById("thumbnailNext");

  const thumbnailTrack =
    document.getElementById("thumbnailTrack");

  const thumbnailViewport =
    document.getElementById("thumbnailViewport");

  const imageCounter =
    document.getElementById("imageCounter");


  let currentIndex = 0;

  const totalImages =
    thumbnails.length;


  function changeImage(index) {

    if (!mainImage || totalImages === 0) {
      return;
    }


    if (index < 0) {
      index = totalImages - 1;
    }


    if (index >= totalImages) {
      index = 0;
    }


    currentIndex = index;


    const thumbnail =
      thumbnails[currentIndex];


    if (!thumbnail) {
      return;
    }


    const thumbnailImage =
      thumbnail.querySelector("img");


    if (!thumbnailImage) {
      return;
    }


    const imageSrc =
      thumbnailImage.getAttribute("src");


    if (!imageSrc) {
      return;
    }


    mainImage.classList.add(
      "image-changing"
    );


    setTimeout(function () {

      if (mainImage) {

        mainImage.src =
          imageSrc;

        mainImage.classList.remove(
          "image-changing"
        );

      }

    }, 150);


    thumbnails.forEach(function (item) {

      item.classList.remove("active");

    });


    thumbnail.classList.add("active");


    if (imageCounter) {

      imageCounter.textContent =
        `${currentIndex + 1} / ${totalImages}`;

    }


    if (
      thumbnail &&
      typeof thumbnail.scrollIntoView === "function"
    ) {

      thumbnail.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });

    }

  }


  thumbnails.forEach(function (
    thumbnail,
    index
  ) {

    thumbnail.addEventListener(
      "click",
      function (e) {

        e.preventDefault();

        changeImage(index);

      }
    );

  });


  if (galleryNext) {

    galleryNext.addEventListener(
      "click",
      function () {

        changeImage(
          currentIndex + 1
        );

      }
    );

  }


  if (galleryPrev) {

    galleryPrev.addEventListener(
      "click",
      function () {

        changeImage(
          currentIndex - 1
        );

      }
    );

  }


  let thumbnailPosition = 0;


  function getVisibleImages() {

    if (window.innerWidth <= 480) {
      return 4;
    }


    if (window.innerWidth <= 767) {
      return 3;
    }


    return 4;

  }


  function updateThumbnailSlider() {

    if (
      !thumbnailTrack ||
      totalImages === 0
    ) {
      return;
    }


    const visible =
      getVisibleImages();


    const maxPosition =
      Math.max(
        0,
        totalImages - visible
      );


    if (
      thumbnailPosition >
      maxPosition
    ) {

      thumbnailPosition =
        maxPosition;

    }


    if (
      thumbnailPosition < 0
    ) {

      thumbnailPosition = 0;

    }


    const firstThumbnail =
      thumbnails[0];


    if (!firstThumbnail) {
      return;
    }


    const thumbnailWidth =
      firstThumbnail.offsetWidth;


    const gap = 10;


    const moveAmount =
      thumbnailPosition *
      (thumbnailWidth + gap);


    thumbnailTrack.style.transform =
      `translateX(-${moveAmount}px)`;


    if (thumbnailPrev) {

      thumbnailPrev.disabled =
        thumbnailPosition <= 0;

    }


    if (thumbnailNext) {

      thumbnailNext.disabled =
        thumbnailPosition >=
        maxPosition;

    }

  }


  if (thumbnailNext) {

    thumbnailNext.addEventListener(
      "click",
      function () {

        thumbnailPosition++;

        updateThumbnailSlider();

      }
    );

  }


  if (thumbnailPrev) {

    thumbnailPrev.addEventListener(
      "click",
      function () {

        thumbnailPosition--;

        updateThumbnailSlider();

      }
    );

  }


  window.addEventListener(
    "resize",
    function () {

      updateThumbnailSlider();

    }
  );


  document.addEventListener(
    "keydown",
    function (event) {

      const activeElement =
        document.activeElement;


      const isTyping =
        activeElement &&
        (
          activeElement.tagName === "INPUT" ||
          activeElement.tagName === "TEXTAREA" ||
          activeElement.tagName === "SELECT" ||
          activeElement.isContentEditable
        );


      if (isTyping) {
        return;
      }


      if (
        event.key === "ArrowLeft"
      ) {

        changeImage(
          currentIndex + 1
        );

      }


      if (
        event.key === "ArrowRight"
      ) {

        changeImage(
          currentIndex - 1
        );

      }

    }
  );


  let touchStartX = 0;

  let touchEndX = 0;


  if (mainImage) {

    mainImage.addEventListener(
      "touchstart",
      function (event) {

        if (
          event.changedTouches &&
          event.changedTouches.length > 0
        ) {

          touchStartX =
            event.changedTouches[0].screenX;

        }

      },
      {
        passive: true
      }
    );


    mainImage.addEventListener(
      "touchend",
      function (event) {

        if (
          event.changedTouches &&
          event.changedTouches.length > 0
        ) {

          touchEndX =
            event.changedTouches[0].screenX;

        }


        const difference =
          touchEndX - touchStartX;


        if (
          difference < -50
        ) {

          changeImage(
            currentIndex + 1
          );

        }


        if (
          difference > 50
        ) {

          changeImage(
            currentIndex - 1
          );

        }

      },
      {
        passive: true
      }
    );

  }


  if (
    mainImage &&
    totalImages > 0
  ) {

    changeImage(0);

    updateThumbnailSlider();

  }


  

  const imageModal =
    document.getElementById("imageModal");

  const modalImage =
    document.getElementById("modalImage");

  const modalClose =
    document.getElementById("modalClose");


  function openImageModal() {

    if (
      !imageModal ||
      !modalImage ||
      !mainImage
    ) {
      return;
    }


    modalImage.src =
      mainImage.src;


    modalImage.alt =
      mainImage.alt || "صورة المنتج";


    imageModal.classList.add("show");


    document.body.style.overflow =
      "hidden";

  }


  function closeImageModal() {

    if (!imageModal) {
      return;
    }


    imageModal.classList.remove("show");


    document.body.style.overflow =
      "";

  }


  if (mainImage) {

    mainImage.addEventListener(
      "click",
      function () {

        openImageModal();

      }
    );

  }


  if (modalClose) {

    modalClose.addEventListener(
      "click",
      function () {

        closeImageModal();

      }
    );

  }


  if (imageModal) {

    imageModal.addEventListener(
      "click",
      function (event) {

        if (
          event.target === imageModal
        ) {

          closeImageModal();

        }

      }
    );

  }


  document.addEventListener(
    "keydown",
    function (event) {

      if (
        event.key === "Escape" &&
        imageModal &&
        imageModal.classList.contains("show")
      ) {

        closeImageModal();

      }

    }
  );


 

const addToCartButtons = document.querySelectorAll(".add-to-cart");

function getCart() {
  try {
    const savedCart = localStorage.getItem("cart");

    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];

  } catch (error) {
    console.error("Error loading cart:", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));

     updateHeaderCartCount();

     window.dispatchEvent(new Event("cartUpdated"));

  } catch (error) {
    console.error("Error saving cart:", error);
  }
}

function updateHeaderCartCount() {
  const cartBadge = document.getElementById("headerCartCount");

  if (!cartBadge) {
    return;
  }

  const cart = getCart();

  const totalQuantity = cart.reduce(function (total, item) {
    return total + Number(item.quantity || 0);
  }, 0);

  cartBadge.textContent = totalQuantity;

  if (totalQuantity > 0) {
    cartBadge.style.display = "flex";
  } else {
    cartBadge.style.display = "none";
  }
}


addToCartButtons.forEach(function (button) {

  button.addEventListener("click", function (event) {

    event.preventDefault();
    event.stopPropagation();

    const productId =
      this.dataset.id;

    const productName =
      this.dataset.name;

    const productPrice =
      Number(this.dataset.price);

    const productImage =
      this.dataset.image;

    const productDescription =
      this.dataset.description || "";


     if (
      !productId ||
      !productName ||
      Number.isNaN(productPrice) ||
      !productImage
    ) {
      console.error("بيانات المنتج غير مكتملة");
      return;
    }


     const cart = getCart();


     const existingProduct = cart.find(function (item) {

      return String(item.id) === String(productId);

    });


    if (existingProduct) {

       existingProduct.quantity =
        Number(existingProduct.quantity || 0) + 1;

    } else {

       cart.push({

        id: String(productId),

        name: productName,

        price: productPrice,

        image: productImage,

        description: productDescription,

        quantity: 1

      });

    }


     saveCart(cart);


     const originalContent =
      this.innerHTML;


    this.innerHTML = `
      <i class="fa-solid fa-check"></i>
      <span>تمت الإضافة للسلة</span>
    `;


    this.classList.add("added");


     const customToast =
      document.getElementById("customToast");


    if (customToast) {

      customToast.classList.add("show");

      setTimeout(function () {

        customToast.classList.remove("show");

      }, 2500);

    }


     const currentButton = this;

    setTimeout(function () {

      currentButton.innerHTML =
        originalContent;

      currentButton.classList.remove("added");

    }, 1500);

  });

});


updateHeaderCartCount();


window.addEventListener(
  "storage",
  updateHeaderCartCount
);


window.addEventListener(
  "cartUpdated",
  updateHeaderCartCount
);


  const productCardLinks =
    document.querySelectorAll(".product-card-link");


  productCardLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

      event.preventDefault();
      event.stopPropagation();


      const href =
        this.getAttribute("href");


      if (!href) {
        return;
      }


      window.location.assign(href);

    });

  });


  

  const packageModal =
    document.getElementById("packageModal");

  const packageModalClose =
    document.getElementById("packageModalClose");

  const modalPackageTitle =
    document.getElementById("modalPackageTitle");

  const customAddCartBtn =
    document.getElementById("customAddCartBtn");

  const customPackageTotal =
    document.getElementById("customPackageTotal");

  const selectedComponents =
    document.getElementById("selectedComponents");


  const packageData = {

    birthday: {

      title: "باكدج عيد الميلاد",

      components: [

        {
          name: "شكل الزينة الأول",
          price: 80,
          image: "https://placehold.co/400x300/f5d9d5/2c1810?text=Decoration+1"
        },

        {
          name: "شكل الزينة الثاني",
          price: 80,
          image: "https://placehold.co/400x300/f1e2c4/2c1810?text=Decoration+2"
        },

        {
          name: "التغريزات",
          price: 40,
          image: "https://placehold.co/400x300/dcebed/2c1810?text=Picks"
        },

        {
          name: "التوزيعات",
          price: 70,
          image: "https://placehold.co/400x300/e9b9aa/2c1810?text=Gifts"
        }

      ]

    },


    baby: {

      title: "باكدج السبوع",

      components: [

        {
          name: "شكل الزينة الأول",
          price: 90,
          image: "https://placehold.co/400x300/f5d9d5/2c1810?text=Decoration+1"
        },

        {
          name: "شكل الزينة الثاني",
          price: 90,
          image: "https://placehold.co/400x300/f1e2c4/2c1810?text=Decoration+2"
        },

        {
          name: "التغريزات",
          price: 45,
          image: "https://placehold.co/400x300/dcebed/2c1810?text=Picks"
        },

        {
          name: "التوزيعات",
          price: 75,
          image: "https://placehold.co/400x300/e9b9aa/2c1810?text=Gifts"
        }

      ]

    },


    kids: {

      title: "باكدج حفلات الأطفال",

      components: [

        {
          name: "شكل الزينة الأول",
          price: 85,
          image: "https://placehold.co/400x300/f5d9d5/2c1810?text=Decoration+1"
        },

        {
          name: "شكل الزينة الثاني",
          price: 85,
          image: "https://placehold.co/400x300/f1e2c4/2c1810?text=Decoration+2"
        },

        {
          name: "التغريزات",
          price: 50,
          image: "https://placehold.co/400x300/dcebed/2c1810?text=Picks"
        },

        {
          name: "التوزيعات",
          price: 80,
          image: "https://placehold.co/400x300/e9b9aa/2c1810?text=Gifts"
        }

      ]

    }

  };


  function getPackageCart() {

    try {

      const savedCart =
        localStorage.getItem("cart");


      if (!savedCart) {
        return [];
      }


      const parsedCart =
        JSON.parse(savedCart);


      return Array.isArray(parsedCart)
        ? parsedCart
        : [];

    } catch (error) {

      return [];

    }

  }


  function savePackageCart(cart) {

    try {

      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );

      updateHeaderCartCount();

    } catch (error) {

      return;

    }

  }


  function addPackageProduct(product) {

    const cart =
      getPackageCart();


    const existingProduct =
      cart.find(function (item) {

        return String(item.id) ===
          String(product.id);

      });


    if (existingProduct) {

      existingProduct.quantity =
        Number(existingProduct.quantity || 0) +
        Number(product.quantity || 1);

    } else {

      cart.push(product);

    }


    savePackageCart(cart);

  }


  if (packageModal) {

    function updateCustomTotal() {

      const selected =
        packageModal.querySelectorAll(
          ".package-component:checked"
        );


      let total = 0;


      selected.forEach(function (item) {

        total +=
          Number(
            item.dataset.price || 0
          );

      });


      if (customPackageTotal) {

        customPackageTotal.textContent =
          total;

      }


      if (selectedComponents) {

        selectedComponents.textContent =
          selected.length === 0
            ? "0 عناصر"
            : `${selected.length} عناصر`;

      }

    }


    const customizeButtons =
      document.querySelectorAll(
        ".package-customize-btn"
      );


    customizeButtons.forEach(function (button) {

      button.addEventListener(
        "click",
        function () {

          const packageType =
            this.dataset.package;


          const currentPackage =
            packageData[packageType];


          if (!currentPackage) {
            return;
          }


          if (modalPackageTitle) {

            modalPackageTitle.textContent =
              currentPackage.title;

          }


          const checkboxes =
            packageModal.querySelectorAll(
              ".package-component"
            );


          checkboxes.forEach(
            function (checkbox, index) {

              const component =
                currentPackage.components[index];


              if (!component) {
                return;
              }


              checkbox.checked =
                false;


              checkbox.dataset.name =
                component.name;


              checkbox.dataset.price =
                component.price;


              checkbox.dataset.image =
                component.image;

            }
          );


          updateCustomTotal();


          packageModal.classList.add("show");


          document.body.style.overflow =
            "hidden";

        }
      );

    });


    const packageComponents =
      packageModal.querySelectorAll(
        ".package-component"
      );


    packageComponents.forEach(
      function (checkbox) {

        checkbox.addEventListener(
          "change",
          updateCustomTotal
        );

      }
    );


    if (customAddCartBtn) {

      customAddCartBtn.addEventListener(
        "click",
        function () {

          const selected =
            packageModal.querySelectorAll(
              ".package-component:checked"
            );


          if (selected.length === 0) {
            return;
          }


          const packageName =
            modalPackageTitle
              ? modalPackageTitle.textContent
              : "الباكدج";


          selected.forEach(
            function (item, index) {

              const componentName =
                item.dataset.name;


              const componentPrice =
                Number(
                  item.dataset.price || 0
                );


              const componentImage =
                item.dataset.image || "";


              addPackageProduct({

                id:
                  `package-component-${Date.now()}-${index}`,

                name:
                  `من ${packageName} — ${componentName}`,

                price:
                  componentPrice,

                image:
                  componentImage,

                description:
                  `${componentName} من ${packageName}`,

                packageName:
                  packageName,

                packageComponent:
                  componentName,

                quantity:
                  1

              });

            }
          );


          const originalContent =
            this.innerHTML;


          this.innerHTML = `
            <i class="fa-solid fa-check"></i>
            تمت إضافة الاختيارات للسلة
          `;


          this.classList.add("added");


          setTimeout(
            function () {

              customAddCartBtn.innerHTML =
                originalContent;


              customAddCartBtn.classList.remove(
                "added"
              );


              closePackageModal();

            },
            1200
          );

        }
      );

    }


    function closePackageModal() {

      packageModal.classList.remove(
        "show"
      );

      document.body.style.overflow =
        "";

    }


    if (packageModalClose) {

      packageModalClose.addEventListener(
        "click",
        closePackageModal
      );

    }


    const packageOverlay =
      packageModal.querySelector(
        ".package-modal-overlay"
      );


    if (packageOverlay) {

      packageOverlay.addEventListener(
        "click",
        closePackageModal
      );

    }


    document.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Escape" &&
          packageModal.classList.contains("show")
        ) {

          closePackageModal();

        }

      }
    );

  }

 

  function updateHeaderCartCount() {

    const cartBadge =
      document.getElementById(
        "headerCartCount"
      );


    if (!cartBadge) {
      return;
    }


    let cart = [];


    try {

      const savedCart =
        localStorage.getItem("cart");


      if (savedCart) {

        const parsedCart =
          JSON.parse(savedCart);


        if (Array.isArray(parsedCart)) {

          cart = parsedCart;

        }

      }

    } catch (error) {

      cart = [];

    }


    const totalQuantity =
      cart.reduce(
        function (total, item) {

          return (
            total +
            Number(
              item.quantity || 0
            )
          );

        },
        0
      );


    cartBadge.textContent =
      totalQuantity;


    if (totalQuantity > 0) {

      cartBadge.style.display =
        "flex";

    } else {

      cartBadge.style.display =
        "none";

    }

  }


  updateHeaderCartCount();


  window.addEventListener(
    "storage",
    updateHeaderCartCount
  );


 
const packageAddButtons =
  document.querySelectorAll(".package-add-btn");


packageAddButtons.forEach(function (button) {

  button.addEventListener("click", function (event) {

    event.preventDefault();
    event.stopPropagation();


    const packageId =
      this.dataset.packageId;

    const packageName =
      this.dataset.packageName;

    const packagePrice =
      Number(this.dataset.packagePrice);

    const packageImage =
      this.dataset.packageImage;

    const packageDescription =
      this.dataset.packageDescription || "";


    

    if (
      !packageId ||
      !packageName ||
      Number.isNaN(packagePrice) ||
      !packageImage
    ) {

      console.error(
        "بيانات الباكدج غير مكتملة"
      );

      return;
    }


    
    let cart = [];

    try {

      const savedCart =
        localStorage.getItem("cart");

      if (savedCart) {

        const parsedCart =
          JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {

          cart = parsedCart;

        }

      }

    } catch (error) {

      console.error(
        "Error loading cart:",
        error
      );

      cart = [];

    }




    const existingPackage =
      cart.find(function (item) {

        return (
          String(item.id) ===
          String(packageId)
        );

      });


    if (existingPackage) {

      existingPackage.quantity =
        Number(existingPackage.quantity || 0) + 1;

    } else {

      cart.push({

        id: String(packageId),

        name: packageName,

        price: packagePrice,

        image: packageImage,

        description: packageDescription,

        quantity: 1,

        type: "package"

      });

    }


 

    try {

      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );

    } catch (error) {

      console.error(
        "Error saving package:",
        error
      );

      return;

    }



    updateHeaderCartCount();


    window.dispatchEvent(
      new Event("cartUpdated")
    );



    const originalContent =
      this.innerHTML;


    this.innerHTML = `
      <i class="fa-solid fa-check"></i>
      <span>تمت إضافة الباكدج</span>
    `;


    this.classList.add("added");




    const customToast =
      document.getElementById("customToast");


    if (customToast) {

      customToast.classList.add("show");


      setTimeout(function () {

        customToast.classList.remove("show");

      }, 2500);

    }




    const currentButton =
      this;


    setTimeout(function () {

      currentButton.innerHTML =
        originalContent;

      currentButton.classList.remove(
        "added"
      );

    }, 1500);

  });

});

  if (typeof AOS !== "undefined") {

    AOS.init({

      duration: 1000,

      once: true,

      offset: 100

    });

  }

});

