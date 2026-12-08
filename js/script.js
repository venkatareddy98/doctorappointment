
/* =========================================
   DOCTOR DATA
========================================= */

const DOCTORS = [
    {
        id: "d1",
        name: "Dr. Ananya Rao",
        specialization: "General Medicine",
        qualification: "MBBS, MD (Internal Medicine)",
        experience: "10 years",
        slots: ["09:00 AM", "10:30 AM", "02:00 PM"],
        emoji: "👩🏻‍⚕️"
    },
    {
        id: "d2",
        name: "Dr. Rahul Mehta",
        specialization: "General Medicine",
        qualification: "MBBS, DNB",
        experience: "8 years",
        slots: ["09:30 AM", "11:00 AM", "04:00 PM"],
        emoji: "👨🏻‍⚕️"
    },
    {
        id: "d3",
        name: "Dr. Priya Nair",
        specialization: "Cardiology",
        qualification: "MBBS, MD, DM (Cardiology)",
        experience: "12 years",
        slots: ["10:00 AM", "12:00 PM", "03:30 PM"],
        emoji: "👩🏽‍⚕️"
    },
    {
        id: "d4",
        name: "Dr. Arjun Kapoor",
        specialization: "Cardiology",
        qualification: "MBBS, MD (Cardiology)",
        experience: "9 years",
        slots: ["09:00 AM", "01:00 PM", "05:00 PM"],
        emoji: "👨🏽‍⚕️"
    },
    {
        id: "d5",
        name: "Dr. Sneha Iyer",
        specialization: "Dermatology",
        qualification: "MBBS, MD (Dermatology)",
        experience: "7 years",
        slots: ["10:30 AM", "12:30 PM", "04:30 PM"],
        emoji: "👩🏼‍⚕️"
    },
    {
        id: "d6",
        name: "Dr. Karthik Reddy",
        specialization: "Pediatrics",
        qualification: "MBBS, MD (Pediatrics)",
        experience: "11 years",
        slots: ["09:30 AM", "11:30 AM", "02:30 PM"],
        emoji: "👨🏻‍⚕️"
    },
    {
        id: "d7",
        name: "Dr. Meera Shah",
        specialization: "Orthopedics",
        qualification: "MBBS, MS (Orthopedics)",
        experience: "13 years",
        slots: ["10:00 AM", "01:30 PM", "04:00 PM"],
        emoji: "👩🏾‍⚕️"
    },
    {
        id: "d8",
        name: "Dr. Vikram Das",
        specialization: "Orthopedics",
        qualification: "MBBS, DNB (Orthopedics)",
        experience: "6 years",
        slots: ["09:00 AM", "12:00 PM", "03:00 PM"],
        emoji: "👨🏼‍⚕️"
    }
];


/* =========================================
   LOCAL STORAGE FUNCTIONS
========================================= */

const getUsers = () =>
    JSON.parse(localStorage.getItem("medicare_users") || "[]");

const getCurrentUser = () =>
    JSON.parse(localStorage.getItem("medicare_current_user") || "null");

const getBookings = () =>
    JSON.parse(localStorage.getItem("medicare_bookings") || "[]");

const saveBookings = (items) =>
    localStorage.setItem("medicare_bookings", JSON.stringify(items));

const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));


/* =========================================
   HEADER FUNCTION
========================================= */

function header() {

    const user = getCurrentUser();
    const header = document.getElementById("site-header");

    if (!header) return;

    header.innerHTML = `
        <header class="site-header">
            <div class="nav-inner">

                <a class="brand" href="index.html">
                    <span class="brand-mark">✚</span>
                    Medi<span>Care</span>
                </a>

                <button
                    class="menu-toggle"
                    id="menu-toggle"
                    aria-label="Toggle menu">
                    ☰
                </button>

                <nav class="nav-links" id="nav-links">
                    <a href="index.html">Home</a>
                    <a href="doctors.html">Find Doctors</a>

                    ${user ? `
                        <a href="appointments.html">My Appointments</a>
                    ` : ""}
                </nav>

                <div class="nav-actions">

                    ${user ? `
                        <span class="nav-user">
                            Hi, ${esc(user.name.split(" ")[0])}
                        </span>

                        <button
                            class="btn btn-outline small"
                            id="logout-btn">
                            Log out
                        </button>
                    ` : `
                        <a class="text-link" href="login.html">
                            Log in
                        </a>

                        <a class="btn btn-primary small" href="register.html">
                            Sign up
                        </a>
                    `}

                </div>
            </div>
        </header>
    `;

    document.getElementById("menu-toggle")
        ?.addEventListener("click", () => {
            document.getElementById("nav-links")
                .classList.toggle("open");
        });

    document.getElementById("logout-btn")
        ?.addEventListener("click", () => {

            localStorage.removeItem("medicare_current_user");
            location.href = "index.html";

        });
}


/* =========================================
   FOOTER FUNCTION
========================================= */

function footer() {

    const f = document.getElementById("site-footer");

    if (f) {
        f.innerHTML = `
            <footer class="site-footer">
                © 2026 MediCare. Your health, our priority.
                <br>
                Demo frontend experience — not a real medical service.
            </footer>
        `;
    }
}


/* =========================================
   LOGIN VALIDATION
========================================= */

function requireLogin() {

    if (!getCurrentUser()) {

        location.href = "login.html?next=" +
            encodeURIComponent(
                location.pathname.split("/").pop() + location.search
            );

        return false;
    }

    return true;
}


/* =========================================
   DOCTOR CARD FUNCTION
========================================= */

function doctorCard(d) {

    return `
        <article class="doctor-card">

            <div class="doctor-top">

                <div class="doctor-avatar">
                    ${d.emoji}
                </div>

                <div>
                    <h3>${esc(d.name)}</h3>

                    <div class="doctor-specialty">
                        ${esc(d.specialization)}
                    </div>
                </div>

            </div>

            <div class="doctor-details">

                <span>
                    Qualifications
                    <b>${esc(d.qualification)}</b>
                </span>

                <span>
                    Experience
                    <b>${esc(d.experience)}</b>
                </span>

            </div>

            <div class="slot-label">
                AVAILABLE SLOTS
            </div>

            <div class="slot-pills">
                ${d.slots.map(s => `
                    <span class="slot-pill">${s}</span>
                `).join("")}
            </div>

            <button
                class="btn btn-primary small book-doctor"
                data-id="${d.id}">
                Book appointment <span>→</span>
            </button>

        </article>
    `;
}


/* =========================================
   DOCTOR DIRECTORY FUNCTION
========================================= */

function initDoctors() {

    const grid = document.getElementById("doctor-grid");

    if (!grid) return;

    const filter = document.getElementById("specialization-filter");
    const search = document.getElementById("doctor-search");

    const params = new URLSearchParams(location.search);

    if (params.get("specialization")) {
        filter.value = params.get("specialization");
    }

    function render() {

        const q = search.value.trim().toLowerCase();
        const spec = filter.value;

        const list = DOCTORS.filter(d =>
            (spec === "All" || d.specialization === spec) &&
            (
                `${d.name} ${d.qualification} ${d.specialization}`
            ).toLowerCase().includes(q)
        );

        grid.innerHTML = list.length
            ? list.map(doctorCard).join("")
            : `
                <div class="empty-state">
                    <h3>No doctors found</h3>
                    <p>Try another name or specialization.</p>
                </div>
            `;

        grid.querySelectorAll(".book-doctor").forEach(b => {

            b.addEventListener("click", () => {

                if (!requireLogin()) return;

                location.href = `appointment.html?doctor=${b.dataset.id}`;

            });

        });
    }

    filter.addEventListener("change", render);
    search.addEventListener("input", render);

    render();
}


/* =========================================
   LOGIN AND REGISTRATION FUNCTIONS
========================================= */

function initAuth() {

    const login = document.getElementById("login-form");

    if (login) {

        login.addEventListener("submit", e => {

            e.preventDefault();

            const data = new FormData(login);

            const email = String(data.get("email"))
                .trim()
                .toLowerCase();

            const password = String(data.get("password"));

            const user = getUsers().find(u =>
                u.email === email &&
                u.password === password
            );

            const msg = login.querySelector(".form-message");

            if (!user) {

                msg.textContent =
                    "Email or password is incorrect. Please try again.";

                return;
            }

            localStorage.setItem(
                "medicare_current_user",
                JSON.stringify({
                    name: user.name,
                    email: user.email
                })
            );

            msg.textContent = "Login successful!";
            msg.classList.add("success");

            const next = new URLSearchParams(location.search)
                .get("next");

            setTimeout(() => {
                location.href = next || "index.html";
            }, 450);

        });
    }


    /* Registration */

    const reg = document.getElementById("register-form");

    if (reg) {

        reg.addEventListener("submit", e => {

            e.preventDefault();

            const data = new FormData(reg);

            const name = String(data.get("name")).trim();

            const email = String(data.get("email"))
                .trim()
                .toLowerCase();

            const password = String(data.get("password"));

            const users = getUsers();

            const msg = reg.querySelector(".form-message");

            if (users.some(u => u.email === email)) {

                msg.textContent =
                    "An account with this email already exists.";

                return;
            }

            users.push({
                name,
                email,
                password
            });

            localStorage.setItem(
                "medicare_users",
                JSON.stringify(users)
            );

            localStorage.setItem(
                "medicare_current_user",
                JSON.stringify({
                    name,
                    email
                })
            );

            msg.textContent = "Account created!";
            msg.classList.add("success");

            setTimeout(() => {
                location.href = "index.html";
            }, 500);

        });
    }
}


/* =========================================
   APPOINTMENT BOOKING FUNCTION
========================================= */

function initBooking() {

    const form = document.getElementById("booking-form");

    if (!form) return;

    if (!requireLogin()) return;

    const select = document.getElementById("booking-doctor");
    const date = document.getElementById("booking-date");
    const time = document.getElementById("booking-time");
    const summary = document.getElementById("selected-doctor");

    const params = new URLSearchParams(location.search);
    const selected = params.get("doctor");

    select.innerHTML = `
        <option value="">Select a doctor</option>
        ${DOCTORS.map(d => `
            <option value="${d.id}">
                ${esc(d.name)} — ${esc(d.specialization)}
            </option>
        `).join("")}
    `;

    date.min = new Date(
        Date.now() - new Date().getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);


    function update() {

        const d = DOCTORS.find(x => x.id === select.value);

        time.innerHTML = `
            <option value="">Select a time</option>
            ${d ? d.slots.map(s => `
                <option>${s}</option>
            `).join("") : ""}
        `;

        summary.innerHTML = d ? `
            <div class="doctor-top">

                <div class="doctor-avatar">
                    ${d.emoji}
                </div>

                <div>
                    <h3>${esc(d.name)}</h3>

                    <div class="doctor-specialty">
                        ${esc(d.specialization)} · ${esc(d.experience)} experience
                    </div>

                    <small>${esc(d.qualification)}</small>
                </div>

            </div>
        ` : "";
    }

    select.addEventListener("change", update);

    if (selected && DOCTORS.some(d => d.id === selected)) {

        select.value = selected;
        update();

    }


    form.addEventListener("submit", e => {

        e.preventDefault();

        const d = DOCTORS.find(x => x.id === select.value);

        const msg = form.querySelector(".form-message");

        if (!d) {

            msg.textContent = "Please choose a doctor.";

            return;
        }

        const booking = {
            id: "MC" + Date.now(),
            user: getCurrentUser().email,
            doctorId: d.id,
            doctorName: d.name,
            specialization: d.specialization,
            qualification: d.qualification,
            emoji: d.emoji,
            date: date.value,
            time: time.value,
            reason: String(
                new FormData(form).get("reason") || ""
            ),
            status: "Confirmed"
        };

        if (!booking.date || !booking.time) {

            msg.textContent =
                "Please select a date and time.";

            return;
        }

        const all = getBookings();

        all.push(booking);

        saveBookings(all);

        sessionStorage.setItem(
            "medicare_last_booking",
            booking.id
        );

        location.href = "confirmation.html";

    });
}


/* =========================================
   MY APPOINTMENTS FUNCTION
========================================= */

function initAppointments() {

    const list = document.getElementById("appointments-list");

    if (!list) return;

    if (!requireLogin()) return;

    const user = getCurrentUser();


    function render() {

        const items = getBookings()
            .filter(b => b.user === user.email)
            .sort((a, b) => a.date.localeCompare(b.date));

        if (!items.length) {

            list.innerHTML = `
                <div class="empty-state">
                    <h3>No appointments yet</h3>

                    <p>
                        When you book a doctor,
                        your appointment will appear here.
                    </p>

                    <a class="btn btn-primary" href="doctors.html">
                        Find a doctor →
                    </a>
                </div>
            `;

            return;
        }


        list.innerHTML = items.map(b => {

            const dt = new Date(b.date + "T00:00:00");

            return `
                <article class="appointment-card">

                    <div class="appointment-main">

                        <div class="appointment-date">
                            <b>${dt.getDate()}</b>

                            <small>
                                ${dt.toLocaleDateString("en-US", {
                                    month: "short"
                                })}
                            </small>
                        </div>

                        <div>
                            <h3>${esc(b.doctorName)}</h3>

                            <p>
                                ${esc(b.specialization)} ·
                                ${dt.toLocaleDateString("en-US", {
                                    weekday: "short",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric"
                                })}
                                · ${esc(b.time)}
                            </p>

                            <span class="status ${
                                b.status === "Cancelled" ? "cancelled" : ""
                            }">
                                ${b.status}
                            </span>
                        </div>

                    </div>

                    ${b.status === "Confirmed" ? `
                        <button
                            class="btn btn-outline small cancel-booking"
                            data-id="${b.id}">
                            Cancel booking
                        </button>
                    ` : ""}

                </article>
            `;

        }).join("");


        list.querySelectorAll(".cancel-booking")
            .forEach(btn => {

                btn.addEventListener("click", () => {

                    if (!confirm("Cancel this appointment?")) return;

                    const all = getBookings();

                    const item = all.find(b =>
                        b.id === btn.dataset.id &&
                        b.user === user.email
                    );

                    if (item) {
                        item.status = "Cancelled";
                    }

                    saveBookings(all);

                    render();

                });

            });

    }

    render();
}


/* =========================================
   BOOKING CONFIRMATION FUNCTION
========================================= */

function initConfirmation() {

    if (!location.pathname.endsWith("confirmation.html")) {
        return;
    }

    const id = sessionStorage.getItem("medicare_last_booking");

    const b = getBookings().find(x => x.id === id);

    const main = document.querySelector("main");

    if (!b) {

        main.innerHTML = `
            <section class="confirmation">

                <h1>No recent booking found</h1>

                <a class="btn btn-primary" href="doctors.html">
                    Find a doctor
                </a>

            </section>
        `;

        return;
    }

    const d = new Date(b.date + "T00:00:00");

    main.innerHTML = `
        <section class="confirmation">

            <div class="confirmation-icon">✓</div>

            <span class="eyebrow">
                BOOKING CONFIRMED
            </span>

            <h1>You're all booked!</h1>

            <p>
                Your appointment has been saved in this browser.
            </p>

            <div
                class="booking-card"
                style="text-align: left; margin-top: 24px">

                <b>${esc(b.doctorName)}</b>

                <p>
                    ${esc(b.specialization)} ·
                    ${esc(b.qualification)}
                </p>

                <p>
                    📅 ${d.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })}
                </p>

                <p>
                    ◷ ${esc(b.time)}
                </p>

                <span class="status">
                    Confirmed
                </span>

            </div>

            <a class="btn btn-primary" href="appointments.html">
                View my appointments →
            </a>

        </section>
    `;
}


/* =========================================
   DOM CONTENT LOADED
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    header();

    footer();

    initAuth();

    initDoctors();

    initBooking();

    initAppointments();

    initConfirmation();

});
