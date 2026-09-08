// window.onload = function () {
//     document.fonts.ready.then(function()){

        
//     }
// };




var title_A = document.getElementById("category_title_containers_A");
var title_A_context = title_A.getContext("2d");

const gradient_A=title_A_context.createLinearGradient(0,0,1200,0);
gradient_A.addColorStop(0, "rgb(0,191,99)");
gradient_A.addColorStop(1, "rgb(82,255,193)");

title_A_context.beginPath();
title_A_context.moveTo(1000, 0);
title_A_context.lineTo(750, 0);
title_A_context.lineTo(1000, 275);
title_A_context.fillStyle = gradient_A;
title_A_context.fill();


title_A_context.font = "italic 80px Amiko_Bold";
title_A_context.fillStyle = "black";
title_A_context.fillText("Mindre personbilar", 105, 170);


var title_B = document.getElementById("category_title_containers_B");
var title_B_context = title_B.getContext("2d");

const gradient_B=title_B_context.createLinearGradient(0,0,1200,0);
gradient_B.addColorStop(0, "rgb(204,0,255)");
gradient_B.addColorStop(1, "rgb(255,0,237)");

title_B_context.beginPath();
title_B_context.moveTo(1000, 0);
title_B_context.lineTo(750, 0);
title_B_context.lineTo(1000, 275);
title_B_context.fillStyle = gradient_B;
title_B_context.fill();

title_B_context.font = "italic 80px Amiko_Bold";
title_B_context.fillStyle = "black";
title_B_context.fillText("Större personbilar", 140, 170);

var title_C = document.getElementById("category_title_containers_C");
var title_C_context = title_C.getContext("2d");

const gradient_C=title_C_context.createLinearGradient(0,0,1200,0);
gradient_C.addColorStop(0, "rgb(255,0,107)");
gradient_C.addColorStop(1, "rgb(255,0,184)");

title_C_context.beginPath();
title_C_context.moveTo(1000, 0);
title_C_context.lineTo(750, 0);
title_C_context.lineTo(1000, 275);
title_C_context.fillStyle = gradient_C;
title_C_context.fill();

title_C_context.font = "italic 80px Amiko_Bold";
title_C_context.fillStyle = "black";
title_C_context.fillText("Husbilar & Campers", 105, 170);