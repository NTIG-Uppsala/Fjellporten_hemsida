const filter_conteiner = document.getElementById('filter_content_container');

let is_first_press = true;

function move_btn() {

        if( is_first_press ){

          filter_conteiner.style.height = "fit-content";
          is_first_press = false;

        }

        if (filter_conteiner.style.height === "0rem") {
            
            filter_conteiner.style.height = "fit-content";

        } 
        
        else {

            filter_conteiner.style.height = "0rem";
            
        }
};
