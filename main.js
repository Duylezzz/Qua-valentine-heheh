// Thay đổi nội dung búc thư ở đây
var letterContent = `Biu à, tớ thật sự rất vui vì Biu đã đi vào cuộc đời tớ. Năm 2025 tưởng chừng là một năm tồi tệ nhưng đã được tô thêm màu sắc nhờ sự xuất hiện của biu. Mặc dù mới chỉ là thời một gian ngắn cùng nhau nhưng nhờ có Biu t đã nhận ra được nhiều điều về bản thân🥺. hãy cùng nhau tạo nên thật nhiều kỉ niệm đẹp nhe🌹.

From Dile😋
`

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 90 

// Hiệu ứng gõ chữ

function effectWrite() {
    var boxLetter = document.querySelector(".letterContent");
    var index = 0;

    function typing() {
        if (index < letterContent.length) {
            var char = letterContent.charAt(index);
            boxLetter.innerHTML += char;

            let delay = durationWrite;

            // Nếu gặp dấu phẩy
            if (char === ",") {
                delay = 400;
            }

            // Nếu gặp dấu chấm
            if (char === ".") {
                delay = 700;
            }

            // Nếu xuống dòng
            if (char === "\n") {
                delay = 500;
            }

            index++;
            setTimeout(typing, delay);
        }
    }

    typing();
}
window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
openBtn.addEventListener("click", () => {
    document.querySelector(".cardValentine").classList.add("active")
    document.querySelector(".container").classList.add("close")
})

var cardValentine = document.querySelector(".cardValentine")

cardValentine.addEventListener("click", () => {
    cardValentine.classList.toggle("open")

    if(cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            document.querySelector(".letterContent").innerHTML = ""
        }, 1000)
    }
})