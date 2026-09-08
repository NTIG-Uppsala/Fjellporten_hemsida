const title_box = document.getElementById("title_container");
const text_list_element = document.getElementById("text_list");

let current_page_index = 0;

let amount_of_pages = 0

async function get_json_data(){

    const response = await fetch("/script/rental_conditions_text.json")
    const temp_data = await response.json()

    pages = temp_data.pages

    amount_of_pages = pages.length

    return pages

}

async function load_page(){

    text_list_element.innerHTML = ``

    pages = await get_json_data()

    title_box.innerHTML = `<h2> ${ pages[current_page_index].title} </h2>`

    for(i in pages[current_page_index].page_text){

        text_list_element.innerHTML += ` <li> ${ pages[current_page_index].page_text[i] } </li> `

    }
    
}

function increase_page_index(){

    if(current_page_index < amount_of_pages -1 ){

        current_page_index ++

        load_page()

    } else{

       current_page_index = 0 

       load_page()

    }

}

function decrease_page_index(){

    if(current_page_index > 0 ){

        current_page_index --

        load_page()

    }else{

       current_page_index = amount_of_pages -1

       load_page()

    }
    
}

get_json_data()
load_page()