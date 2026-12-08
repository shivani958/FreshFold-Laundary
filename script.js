/* =====================================================
   EMAILJS CONFIGURATION
   ===================================================== */

const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";

const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";


/* Initialize EmailJS */

emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});


/* =====================================================
   SERVICES DATA
   ===================================================== */

const services = [

    {
        id: 1,

        name: "Wash & Fold",

        price: 199,

        description:
            "Everyday washing and neat folding.",

        image:
            "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80"
    },


    {
        id: 2,

        name: "Dry Cleaning",

        price: 299,

        description:
            "Gentle professional cleaning for special clothes.",

        image:
            "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80"
    },


    {
        id: 3,

        name: "Ironing",

        price: 99,

        description:
            "Crisp and wrinkle-free clothes.",

        image:
            "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=600&q=80"
    },


    {
        id: 4,

        name: "Stain Removal",

        price: 149,

        description:
            "Special treatment for difficult stains.",

        image:
            "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80"
    },


    {
        id: 5,

        name: "Shoe Cleaning",

        price: 249,

        description:
            "Deep cleaning for your everyday footwear.",

        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },


    {
        id: 6,

        name: "Curtain Cleaning",

        price: 399,

        description:
            "Fresh and clean curtains for your home.",

        image:
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
    }

];


/* =====================================================
   CART
   ===================================================== */

let cart = [];


/* =====================================================
   GET HTML ELEMENTS
   ===================================================== */

const serviceList =
    document.getElementById("serviceList");

const cartList =
    document.getElementById("cartList");

const cartCount =
    document.getElementById("cartCount");

const totalAmount =
    document.getElementById("totalAmount");

const bookingForm =
    document.getElementById("bookingForm");

const bookingMessage =
    document.getElementById("bookingMessage");

const toast =
    document.getElementById("toast");


/* =====================================================
   FORMAT PRICE
   ===================================================== */

function formatPrice(price) {

    return `₹${price.toLocaleString("en-IN")}`;

}


/* =====================================================
   SHOW TOAST
   ===================================================== */

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2200);

}


/* =====================================================
   DISPLAY SERVICES
   ===================================================== */

function renderServices() {

    serviceList.innerHTML = "";


    services.forEach(function(service) {


        const isInCart =
            cart.some(function(item) {

                return item.id === service.id;

            });


        const serviceItem =
            document.createElement("div");


        serviceItem.className =
            "service-item";


        serviceItem.innerHTML = `

            <img
                class="service-item-image"
                src="${service.image}"
                alt="${service.name}"
            >


            <div class="service-info">

                <h3>
                    ${service.name}
                </h3>

                <p>
                    ${service.description}
                </p>

                <div class="service-price">
                    ${formatPrice(service.price)}
                </div>

            </div>


            <div class="service-buttons">

                <button
                    class="add-btn ${isInCart ? "selected" : ""}"
                    data-id="${service.id}"
                    data-action="add">

                    ${isInCart ? "Added" : "Add Items"}

                </button>


                <button
                    class="remove-btn"
                    data-id="${service.id}"
                    data-action="remove">

                    Remove Now

                </button>

            </div>

        `;


        serviceList.appendChild(serviceItem);

    });

}


/* =====================================================
   ADD TO CART
   ===================================================== */

function addToCart(id) {


    const service =
        services.find(function(item) {

            return item.id === id;

        });


    if (!service) {

        return;

    }


    const alreadyAdded =
        cart.some(function(item) {

            return item.id === id;

        });


    if (alreadyAdded) {

        showToast(
            "This service is already in your cart."
        );

        return;

    }


    cart.push(service);


    renderServices();

    renderCart();


    showToast(
        `${service.name} added to cart.`
    );

}


/* =====================================================
   REMOVE FROM CART
   ===================================================== */

function removeFromCart(id) {


    const item =
        cart.find(function(service) {

            return service.id === id;

        });


    cart =
        cart.filter(function(service) {

            return service.id !== id;

        });


    renderServices();

    renderCart();


    if (item) {

        showToast(
            `${item.name} removed from cart.`
        );

    }

}


/* =====================================================
   SERVICE BUTTON CLICK
   ===================================================== */

serviceList.addEventListener(
    "click",
    function(event) {


        const button =
            event.target.closest("button");


        if (!button) {

            return;

        }


        const id =
            Number(button.dataset.id);


        const action =
            button.dataset.action;


        if (action === "add") {

            addToCart(id);

        }


        if (action === "remove") {

            removeFromCart(id);

        }

    }
);


/* =====================================================
   DISPLAY CART
   ===================================================== */

function renderCart() {


    cartCount.textContent =
        cart.length;


    if (cart.length === 0) {


        cartList.innerHTML = `

            <div class="empty-cart">

                <div class="empty-icon">
                    🧺
                </div>

                <h3>
                    No items added
                </h3>

                <p>
                    Your selected laundry services
                    will appear here.
                </p>

            </div>

        `;

    }


    else {


        cartList.innerHTML = "";


        cart.forEach(function(item) {


            const cartItem =
                document.createElement("div");


            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div>

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ${formatPrice(item.price)}
                    </p>

                </div>


                <button
                    class="remove-btn"
                    data-cart-remove="${item.id}">

                    Remove

                </button>

            `;


            cartList.appendChild(cartItem);

        });

    }


    calculateTotal();

}


/* =====================================================
   CART REMOVE BUTTON
   ===================================================== */

cartList.addEventListener(
    "click",
    function(event) {


        const button =
            event.target.closest(
                "[data-cart-remove]"
            );


        if (!button) {

            return;

        }


        const id =
            Number(button.dataset.cartRemove);


        removeFromCart(id);

    }
);


/* =====================================================
   CALCULATE TOTAL
   ===================================================== */

function calculateTotal() {


    const total =
        cart.reduce(
            function(sum, item) {

                return sum + item.price;

            },
            0
        );


    totalAmount.textContent =
        formatPrice(total);

}


/* =====================================================
   HERO BUTTON
   ===================================================== */

document
    .getElementById("heroBookBtn")
    .addEventListener(
        "click",
        function() {


            document
                .getElementById("services")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );


/* =====================================================
   BOOKING FORM
   ===================================================== */

bookingForm.addEventListener(
    "submit",
    function(event) {


        event.preventDefault();


        /* Check cart */

        if (cart.length === 0) {


            showToast(
                "Please add at least one service first."
            );


            return;

        }


        /* Customer information */

        const name =
            document
                .getElementById("fullName")
                .value
                .trim();


        const email =
            document
                .getElementById("email")
                .value
                .trim();


        const phone =
            document
                .getElementById("phone")
                .value
                .trim();


        /* Selected services */

        const serviceNames =
            cart
                .map(function(item) {

                    return item.name;

                })
                .join(", ");


        /* Total amount */

        const total =
            cart.reduce(
                function(sum, item) {

                    return sum + item.price;

                },
                0
            );


        /* EmailJS data */

        const templateParams = {

            name: name,

            email: email,

            phone: phone,

            services: serviceNames,

            total: formatPrice(total)

        };


        /* Button */

        const bookButton =
            document.getElementById(
                "bookNowBtn"
            );


        bookButton.disabled = true;

        bookButton.textContent =
            "Sending...";


        /* Send Email */

        emailjs
            .send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams
            )


            .then(function(response) {


                console.log(
                    "Email sent successfully:",
                    response.status,
                    response.text
                );


                bookingMessage.textContent =
                    "Thank you For Booking the Service We will get back to you soon!";


                bookingMessage.classList.add(
                    "show"
                );


                showToast(
                    "Booking confirmed successfully!"
                );


                bookingForm.reset();


                cart = [];


                renderServices();

                renderCart();

            })


            .catch(function(error) {


                console.error(
                    "EmailJS Error:",
                    error
                );


                showToast(
                    "Booking failed. Check your EmailJS settings."
                );

            })


            .finally(function() {


                bookButton.disabled = false;

                bookButton.textContent =
                    "Book Now";

            });

    }
);


/* =====================================================
   NEWSLETTER
   ===================================================== */

document
    .getElementById("newsletterForm")
    .addEventListener(
        "submit",
        function(event) {


            event.preventDefault();


            const name =
                document
                    .getElementById(
                        "newsletterName"
                    )
                    .value;


            showToast(
                `Thank you ${name}! You subscribed successfully.`
            );


            event.target.reset();

        }
    );


/* =====================================================
   INITIALIZE WEBSITE
   ===================================================== */

renderServices();

renderCart();