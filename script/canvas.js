var c = document.getElementById("category_title_containers");
var ctx = c.getContext("2d");
var font = document.getElementById("Amiko_Bold")

const grad=ctx.createLinearGradient(0,0,800,0);
grad.addColorStop(0, "darkgreen");
grad.addColorStop(1, "lightgreen");

ctx.beginPath();
ctx.moveTo(900, 0);
ctx.lineTo(600, 0);
ctx.lineTo(900, 300);
ctx.fillStyle = grad;
ctx.fill();


ctx.fillStyle = "black";
ctx.font = "italic 80px Amiko";
ctx.fillText("Mindre personbilar", 65, 180);