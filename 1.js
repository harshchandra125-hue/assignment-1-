var a = document.querySelector("input")
var b = document.querySelector("input[type='date']")
var c = document.querySelector("select")
var d = document.querySelector("textarea")

var btn = document.querySelectorAll("button")

var msg = document.querySelector(".msg")

btn[0].onclick = function () {

    if (a.value == "") {
        alert("pls fill title")
    } else {

        var x = document.createElement("p")
        x.innerHTML = a.value + " - " + c.value + " - " + b.value

        x.style.background = "#eee"
        x.style.marginTop = "5px"
        x.style.padding = "5px"

        msg.innerHTML = ""
        msg.parentNode.appendChild(x)

        a.value = ""
        b.value = ""
        d.value = ""
    }
}

btn[1].onclick = function () {

    var allp = msg.parentNode.getElementsByTagName("p")

    for (var i = 0; i < allp.length; i++) {
        allp[i].remove()
        i--
    }

    msg.innerText = "No events yet"
}

btn[2].onclick = function () {

    var y = document.createElement("p")
    y.innerHTML = "<b>Demo Event</b> | Conference | 2025-12-12"
    y.style.background = "#ccc"
    y.style.padding = "6px"

    msg.innerHTML = ""
    msg.parentNode.appendChild(y)
}


// dom part
var t = document.getElementById("domText")
var cb = document.getElementById("colorBtn")

document.onkeydown = function (e) {
    t.innerHTML = "key : " + e.key
}

cb.onclick = function () {
    t.style.color = "red"
    t.innerText = "made red"
}
