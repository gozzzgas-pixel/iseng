document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil Parameter Nama Tamu dari URL (misal: ?to=Budi)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to') || 'Tamu Undangan';
    document.getElementById('guest-name').innerText = guestName;

    // 2. Logika Buka Undangan
    const openBtn = document.getElementById('open-btn');
    const coverScreen = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const audioCtrl = document.getElementById('audio-ctrl');
    let isPlaying = false;

    openBtn.addEventListener('click', () => {
        // Scroll ke atas (reset)
        window.scrollTo(0, 0);
        
        // Sembunyikan cover
        coverScreen.classList.add('slide-up');
        
        // Tampilkan konten utama & tombol audio
        mainContent.classList.remove('hidden');
        audioCtrl.classList.remove('hidden');

        // Mainkan musik dari detik ke-12
        bgMusic.currentTime = 12;
        bgMusic.play().then(() => {
            isPlaying = true;
        }).catch(err => console.log("Audio autoplay diblokir browser: ", err));

        // Hapus cover dari DOM setelah animasi selesai agar tidak mengganggu klik
        setTimeout(() => {
            coverScreen.style.display = 'none';
        }, 1000);
    });

    // 2.b. Logika Loop Musik (00:12 - 02:28)
    if(bgMusic) {
        bgMusic.addEventListener('timeupdate', () => {
            if(bgMusic.currentTime >= 148) {
                bgMusic.currentTime = 12;
                bgMusic.play();
            }
        });
    }

    // 3. Logika Tombol Audio
    audioCtrl.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            audioCtrl.classList.add('paused');
        } else {
            bgMusic.play();
            audioCtrl.classList.remove('paused');
        }
        isPlaying = !isPlaying;
    });

    // 4. Logika Buka Hadiah Digital (Digital Envelope)
    const btnGift = document.getElementById('btn-gift');
    const giftInfo = document.getElementById('gift-info');

    if(btnGift) {
        btnGift.addEventListener('click', () => {
            giftInfo.classList.toggle('hidden');
            if(giftInfo.classList.contains('hidden')){
                btnGift.innerText = 'Kirim Kado';
            } else {
                btnGift.innerText = 'Tutup';
            }
        });
    }

    // 5. Animasi Scroll Fade-up
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // 6. Logika Countdown Timer
    // Set tanggal pernikahan di sini (Format: Year, Month (0-11), Day, Hours, Minutes)
    const weddingDate = new Date(2028, 9, 28, 8, 0, 0).getTime(); // 28 Oktober 2028

    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            clearInterval(countdown);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const elDays = document.getElementById("days");
        const elHours = document.getElementById("hours");
        const elMins = document.getElementById("minutes");
        const elSecs = document.getElementById("seconds");

        if(elDays) elDays.innerText = days < 10 ? "0" + days : days;
        if(elHours) elHours.innerText = hours < 10 ? "0" + hours : hours;
        if(elMins) elMins.innerText = minutes < 10 ? "0" + minutes : minutes;
        if(elSecs) elSecs.innerText = seconds < 10 ? "0" + seconds : seconds;
        
    }, 1000);
    // 7. Lightbox Logic
    window.openLightbox = function(imgUrl, captionText) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        
        if(lightbox && lightboxImg && lightboxCaption) {
            lightbox.style.display = 'flex';
            lightboxImg.src = imgUrl;
            lightboxCaption.innerText = captionText;
        }
    }

    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        if(lightbox) lightbox.style.display = 'none';
    }

    // 8. Inisialisasi Particles.js untuk animasi debu terbang/sparkles minimalis
    if(typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#d4af37" }, // Gold accent
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
                "size": { "value": 3, "random": true, "anim": { "enable": false, "speed": 40, "size_min": 0.1, "sync": false } },
                "line_linked": { "enable": false },
                "move": { "enable": true, "speed": 1, "direction": "top", "random": true, "straight": false, "out_mode": "out", "bounce": false, "attract": { "enable": false, "rotateX": 600, "rotateY": 1200 } }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": false }, "onclick": { "enable": false }, "resize": true }
            },
            "retina_detect": true
        });
    }
});

// Fungsi Copy Nomor Rekening
function copyRek(elementId) {
    const textToCopy = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert("Nomor rekening berhasil disalin!");
    }).catch(err => {
        console.error('Gagal menyalin teks: ', err);
    });
}
