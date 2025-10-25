function Oblicz() {
    var far = document.getElementById("far").value
    var cel = (far-32) * (5/9)
    document.getElementById("div").innerHTML = cel;
} 