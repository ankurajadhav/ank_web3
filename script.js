function calculateSimpleInterest(p, r, t) {
    return (p * r * t) / 100;
}

function calculateSI() {
    var p = parseFloat(document.getElementById("p").value);
    var r = parseFloat(document.getElementById("r").value);
    var t = parseFloat(document.getElementById("t").value);

    var si = calculateSimpleInterest(p, r, t);

    document.getElementById("result").innerHTML = "Simple Interest: " + si;
}