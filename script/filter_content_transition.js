const content = document.getElementById('filter_content_container');
const moving_btn = document.getElementById("filter_btn")
var is_first_use = true;

function move_btn() {

        if( is_first_use ){

          content.style.height = "0rem";
          is_first_use = false;  

        }

        console.log(content.style.height)

        if (content.style.height === "0rem") {
            content.style.height = "10rem";

        } 
        
        else {

            content.style.height = "0rem";
            
        }
};
