const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const snap = document.getElementById('snap');
const photo = document.getElementById('photo');

// 1. Kameraga ulanish
async function initCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: true, 
            audio: false 
        });
        video.srcObject = stream;
    } catch (e) {
        console.error("Kameraga ulanishda xato:", e);
        alert("Kameraga ruxsat berilmadi yoki xato yuz berdi.");
    }
}

// 2. Rasmga olish funksiyasi
snap.addEventListener('click', () => {
    const context = canvas.getContext('2d');
    // Videodan kadrni kesib olib canvasga chizamiz
    context.drawImage(video, 0, 0, 640, 480);
    
    // Canvasdagi tasvirni rasm (PNG) formatiga o'tkazamiz
    const dataURL = canvas.toDataURL('image/png');
    photo.setAttribute('src', dataURL);
});

// Kamerani ishga tushirish
initCamera();