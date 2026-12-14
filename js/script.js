
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // FORM CONTACT WHATSAPP
    // =========================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const nama = document.getElementById("nama").value;
            const email = document.getElementById("email").value;
            const subjek = document.getElementById("subjek").value;
            const pesan = document.getElementById("pesan").value;

            const nomorWhatsApp = "628218317665";

            const isiPesan =
                "Halo Laras Melayu!\n\n" +
                "Nama: " + nama + "\n" +
                "Email: " + email + "\n" +
                "Subjek: " + subjek + "\n" +
                "Pesan: " + pesan;

            const linkWhatsApp =
                "https://wa.me/" + nomorWhatsApp +
                "?text=" + encodeURIComponent(isiPesan);

            window.open(linkWhatsApp, "_blank");
        });
    }

    // =========================
    // SEARCH PRODUK SHOP
    // =========================

    const searchInput = document.getElementById("searchInput");
    const productCards = document.querySelectorAll(
        ".shop-product-grid .shop-product-card"
    );

    if (searchInput && productCards.length > 0) {

        searchInput.addEventListener("input", function() {

            const keyword = this.value.toLowerCase().trim();

            productCards.forEach(function(card) {

                const namaProduk = card.querySelector("h3")
                    .textContent.toLowerCase();

                const kategoriProduk = card.querySelector("span")
                    .textContent.toLowerCase();

                const cocok =
                    namaProduk.includes(keyword) ||
                    kategoriProduk.includes(keyword);

                card.style.display = cocok ? "" : "none";

            });

        });

    }

});
// NOMOR WHATSAPP LARAS MELAYU
const whatsappNumber = "628218317665";

// FORM CONTACT
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Mohon lengkapi semua data terlebih dahulu.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Masukkan alamat email yang valid.");
        return;
    }

    const whatsappMessage =
        `Halo Laras Melayu!\n\n` +
        `Saya ingin menghubungi pihak Laras Melayu.\n\n` +
        `Nama: ${name}\n` +
        `Email: ${email}\n` +
        `Subjek: ${subject}\n\n` +
        `Pesan:\n${message}\n\n` +
        `Terima kasih.`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    contactForm.reset();
});

// NAVBAR MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("show");
});

// MENUTUP MENU SETELAH LINK DIKLIK
document.querySelectorAll(".nav-menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("show");
    });
});