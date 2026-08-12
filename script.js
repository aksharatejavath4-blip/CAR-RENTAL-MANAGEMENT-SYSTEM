const cars = [
    {
        id: 1,
        name: "Toyota Camry",
        type: "Sedan",
        category: "Premium Sedan",
        price: 1800,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 2,
        name: "Hyundai Creta",
        type: "SUV",
        category: "Comfortable SUV",
        price: 2200,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 3,
        name: "Tata Nexon",
        type: "SUV",
        category: "Compact SUV",
        price: 1500,
        seats: 5,
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 4,
        name: "Maruti Swift",
        type: "Hatchback",
        category: "City Hatchback",
        price: 1000,
        seats: 5,
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 5,
        name: "BMW 3 Series",
        type: "Luxury",
        category: "Luxury Sedan",
        price: 3500,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 6,
        name: "Kia Seltos",
        type: "SUV",
        category: "Premium SUV",
        price: 2000,
        seats: 5,
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=85"
    }
];

const carGrid = document.getElementById("carGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");
const filterBtn = document.getElementById("filterBtn");
const resetBtn = document.getElementById("resetBtn");

const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");
const bookingForm = document.getElementById("bookingForm");

const selectedCarName = document.getElementById("selectedCarName");
const dailyPrice = document.getElementById("dailyPrice");
const rentalDays = document.getElementById("rentalDays");
const summaryDays = document.getElementById("summaryDays");
const totalPrice = document.getElementById("totalPrice");
const pickupDate = document.getElementById("pickupDate");

const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerEmail = document.getElementById("customerEmail");

const toast = document.getElementById("toast");
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");

let selectedCar = null;

function formatPrice(price) {
    return `₹${price.toLocaleString("en-IN")}`;
}

function renderCars(carList) {
    carGrid.innerHTML = "";

    carList.forEach(car => {
        const card = document.createElement("article");

        card.className = "car-card";

        card.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.name}" loading="lazy">
                <span class="car-tag">${car.type}</span>
            </div>

            <div class="car-info">
                <h3>${car.name}</h3>

                <p class="car-subtitle">
                    ${car.category}
                </p>

                <div class="car-details">
                    <span>👥 ${car.seats} Seats</span>
                    <span>⚙ ${car.transmission}</span>
                    <span>⛽ ${car.fuel}</span>
                </div>

                <div class="car-bottom">
                    <div class="price">
                        ${formatPrice(car.price)}
                        <small>/ day</small>
                    </div>

                    <button
                        class="rent-btn"
                        data-car-id="${car.id}">
                        Book Now
                    </button>
                </div>
            </div>
        `;

        carGrid.appendChild(card);
    });

    resultCount.textContent =
        `${carList.length} ${carList.length === 1 ? "car" : "cars"} available`;

    emptyState.style.display =
        carList.length === 0 ? "block" : "none";
}

function filterCars() {
    const searchValue =
        searchInput.value.trim().toLowerCase();

    const selectedType =
        typeFilter.value;

    const selectedPrice =
        priceFilter.value;

    const filteredCars = cars.filter(car => {
        const matchesSearch =
            car.name.toLowerCase().includes(searchValue);

        const matchesType =
            selectedType === "all" ||
            car.type === selectedType;

        const matchesPrice =
            selectedPrice === "all" ||
            car.price <= Number(selectedPrice);

        return matchesSearch &&
            matchesType &&
            matchesPrice;
    });

    renderCars(filteredCars);
}

function openBooking(car) {
    selectedCar = car;

    selectedCarName.textContent = car.name;
    dailyPrice.textContent = formatPrice(car.price);

    rentalDays.value = 1;

    updateTotal();

    bookingModal.classList.add("show");
    bookingModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeBooking() {
    bookingModal.classList.remove("show");
    bookingModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

function updateTotal() {
    if (!selectedCar) {
        return;
    }

    let days = Number(rentalDays.value);

    if (days < 1 || isNaN(days)) {
        days = 1;
        rentalDays.value = 1;
    }

    if (days > 30) {
        days = 30;
        rentalDays.value = 30;
    }

    const total = selectedCar.price * days;

    summaryDays.textContent = days;
    totalPrice.textContent = formatPrice(total);
}

function showToast(message) {
    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}

function saveBooking(booking) {
    const bookings =
        JSON.parse(
            localStorage.getItem("driveEaseBookings") || "[]"
        );

    bookings.push(booking);

    localStorage.setItem(
        "driveEaseBookings",
        JSON.stringify(bookings)
    );
}

filterBtn.addEventListener("click", filterCars);

searchInput.addEventListener(
    "input",
    filterCars
);

typeFilter.addEventListener(
    "change",
    filterCars
);

priceFilter.addEventListener(
    "change",
    filterCars
);

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    typeFilter.value = "all";
    priceFilter.value = "all";

    renderCars(cars);
});

carGrid.addEventListener("click", event => {
    const button =
        event.target.closest(".rent-btn");

    if (!button) {
        return;
    }

    const carId =
        Number(button.dataset.carId);

    const car =
        cars.find(item => item.id === carId);

    if (car) {
        openBooking(car);
    }
});

rentalDays.addEventListener(
    "input",
    updateTotal
);

closeModal.addEventListener(
    "click",
    closeBooking
);

bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) {
        closeBooking();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeBooking();
    }
});

bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!selectedCar) {
        return;
    }

    const days =
        Math.max(
            1,
            Math.min(
                30,
                Number(rentalDays.value) || 1
            )
        );

    const booking = {
        id: Date.now(),
        carName: selectedCar.name,
        customerName: customerName.value.trim(),
        phone: customerPhone.value.trim(),
        email: customerEmail.value.trim(),
        pickupDate: pickupDate.value,
        rentalDays: days,
        dailyPrice: selectedCar.price,
        totalPrice: selectedCar.price * days,
        bookingDate: new Date().toISOString()
    };

    saveBooking(booking);

    bookingForm.reset();

    closeBooking();

    showToast(
        `✓ ${selectedCar.name} booked successfully! Total: ${formatPrice(booking.totalPrice)}`
    );
});

const today = new Date();

today.setMinutes(
    today.getMinutes() -
    today.getTimezoneOffset()
);

pickupDate.min =
    today.toISOString().split("T")[0];

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

document.addEventListener("click", event => {
    if (
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {
        nav.classList.remove("open");
    }
});

renderCars(cars);
