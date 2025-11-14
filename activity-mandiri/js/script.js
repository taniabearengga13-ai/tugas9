function fn_ValForm() {

    var sMsg = "";

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    // Regex dari soal
    var emailRegex = /^[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]@[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]\.[a-z0-9]{2,4}$/;

    // Validasi nama
    if (name === "") {
        sMsg += "\n* Anda belum mengisikan nama";
    }

    // Validasi email kosong
    if (email === "") {
        sMsg += "\n* Anda belum mengisikan email";
    } 
    // Validasi format email
    else if (!emailRegex.test(email)) {
        sMsg += "\n* Format email tidak valid";
    }

    // Validasi pesan
    if (message === "") {
        sMsg += "\n* Anda belum mengisikan pesan";
    }

    // Bila ada error
    if (sMsg !== "") {
        alert("Peringatan:\n" + sMsg);
        return false;
    }

    return true;
}
