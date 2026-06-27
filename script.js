document.addEventListener("DOMContentLoaded", () => {
    const imageInput = document.getElementById("imageInput");
    const heroImage = document.getElementById("heroImage");
    const uploadPlaceholder = document.getElementById("uploadPlaceholder");
    const imageWrapper = document.getElementById("dropZone");

    if (imageInput) {
        imageInput.addEventListener("change", function() {
            const file = this.files[0]; 
            
            if (file) {
                const reader = new FileReader();
                
                reader.addEventListener("load", function() {
                    heroImage.setAttribute("src", this.result); 
                    heroImage.style.display = "block"; 
                    uploadPlaceholder.style.display = "none"; 
                    imageWrapper.style.border = "none"; 
                });
                reader.readAsDataURL(file); 
            }
        });
    }
    const joinBtn = document.getElementById("joinBtn");
    if(joinBtn) {
        joinBtn.addEventListener("click", () => {
            alert("Welcome to Infinity Reality! Connecting to servers...");
        });
    }
    const systemBtn = document.getElementById("systemBtn");
    if(systemBtn) {
        systemBtn.addEventListener("click", () => {
            systemBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';
            setTimeout(() => {
                systemBtn.innerHTML = '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> System Ready';
                alert("Your system is fully compatible!");
            }, 2000);
        });
    }
    const onlineCountText = document.getElementById("onlineCount");
    if(onlineCountText) {
        setInterval(() => {
            let randomPlayers = Math.floor(Math.random() * (2500 - 2400 + 1)) + 2400;
            onlineCountText.innerText = randomPlayers.toLocaleString();
        }, 3000);
    }
});
