document.body.style.fontFamily = "Arial";
document.body.style.padding = "20px";

function show() {

    let str = document.getElementById("text").value;
    let res = "";

    for(let i = str.length - 1; i >= 0; i -= 2) {
        res += str[i] + " ";
    }

    document.getElementById("res").innerHTML = res;
}