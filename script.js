function generateQR() {
    const upi = document.getElementById("upi").value.trim();
    const name = document.getElementById("bname").value.trim();
    const logoFile = document.getElementById("logo").files[0];

    if (!upi || !name) {
        alert("Enter UPI ID and Business Name");
        return;
    }

    const qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
        encodeURIComponent("upi://pay?pa=" + upi);

    const qrImg = document.getElementById("qrImg");
qrImg.crossOrigin = "anonymous";
qrImg.src = qrURL;

    document.getElementById("namePreview").innerText = name;
    document.getElementById("card").style.display = "block";
    document.getElementById("downloadBtn").disabled = false;

    if (logoFile) {
        const reader = new FileReader();
        reader.onload = () => {
            document.getElementById("logoPreview").src = reader.result;
        };
        reader.readAsDataURL(logoFile);
    }
}

function downloadQR() {
    html2canvas(document.getElementById("card"), {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(canvas => {
        const link = document.createElement("a");
        link.download = "Branded-UPI-QR.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}
