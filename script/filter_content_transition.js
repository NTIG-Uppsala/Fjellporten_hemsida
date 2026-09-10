const filter_container = document.getElementById('filter_content_container');

let is_first_press = true;

function move_btn() {

        if( is_first_press ){

          filter_container.style.height = "fit-content";
          is_first_press = false;

        }

        if (filter_container.style.height === "0rem") {
            
            filter_container.style.height = "fit-content";

        } 
        
        else {

            filter_container.style.height = "0rem";
            
        }
};
