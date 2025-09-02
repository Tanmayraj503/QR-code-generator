const inputText = document.querySelector("#input-text");
const qrcodebox = document.querySelector(".qrcode");
const qrcodeImg = document.querySelector("#qrcode-img");

function generateQRCode() {
    if (inputText.value.length === 0) {
        alert("Enter valid Text or URL");
    }
    else{
        qrcodeImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + inputText.value;
        qrcodebox.classList.add("active");
    }
    }

inputText.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        generateQRCode();
    }
});