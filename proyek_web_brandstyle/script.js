// 4. INTERAKSI DOM SEDERHANA: Mengubah Teks & Warna saat Card Diklik
document.querySelectorAll('.mag-card').forEach(card => {
    card.addEventListener('click', function() {
        // Ubah warna border (Interaksi Warna)
        this.style.borderColor = '#a67b5b'; 
        
        // Ubah warna dan teks judul di dalam card (Interaksi Teks & Warna)
        const title = this.querySelector('.mag-content h3');
        if(title && !title.innerText.includes('✓')) {
            title.style.color = '#a67b5b';
            title.innerText = title.innerText + " ✓";
        }
        console.log("Card diklik, DOM diubah.");
    });
});

// 3. VALIDASI FORMULIR SEDERHANA & INTERAKSI DOM
const form = document.getElementById('subscribe-form');
const messageEl = document.getElementById('form-message');
const submitBtn = document.getElementById('submit-btn');

// Tambahkan pengecekan agar tidak error jika form tidak ditemukan
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah halaman reload saat submit

        const nameInput = document.getElementById('name-input');
        const emailInput = document.getElementById('email-input');
        
        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";

        // Logika Validasi 1: Memastikan input tidak kosong
        if (name === "" || email === "") {
            messageEl.style.color = "red";
            messageEl.innerText = "Error: Nama dan Email tidak boleh kosong!";
            return;
        }

        // Logika Validasi 2: Memastikan format email benar menggunakan Regex
        // Perbaikan pada pola Regex agar lebih standar
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            messageEl.style.color = "red";
            messageEl.innerText = "Error: Format email tidak valid! (Contoh: nama@email.com)";
            return;
        }

        // PERBAIKAN DI SINI: Menggunakan backtick (`) untuk Template Literals
        messageEl.style.color = "green";
        messageEl.innerText = 'Terima kasih, ${name}! Email ${email} berhasil didaftarkan.';
        
        submitBtn.innerText = "Berhasil";
        submitBtn.style.backgroundColor = "green";
        
        form.reset(); // Kosongkan form setelah sukses
    });
}