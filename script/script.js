const small_cars_box = document.getElementById("small_cars_container")
const large_cars_box = document.getElementById("large_cars_container")
const camper_cars_box = document.getElementById("camper_cars_container")

const typ_input = document.getElementById("type_input")
const drivmedel_input = document.getElementById("drivmedel_input")
const växellåda_input = document.getElementById("vaxellada_input")
const drivning_input = document.getElementById("drivning_input")
const saten_input = document.getElementById("saten_input")
const dorrar_input = document.getElementById("dorrar_input")
const forbrukning_min_input = document.getElementById("forbrukning_min_input")
const forbrukning_max_input = document.getElementById("forbrukning_max_input")
const pris_per_dygn_min_input = document.getElementById("price_day_min_input")
const pris_per_dygn_max_input = document.getElementById("price_day_max_input")


async function add_products(filters){

    const response = await fetch("/script/products.json")
    const data = await response.json()

    console.log(data.products)

    var products = data.products;

    small_cars_box.innerHTML = ``
    large_cars_box.innerHTML = ``
    camper_cars_box.innerHTML = ``

    if( filters.Has_filters === false){

        for (i in products) {

            if( products[i].Typ === "Mindre bil" ){

                small_cars_box.innerHTML += `<div class="product_info_boxes" class="${products[i].Prisklass}" id="${products[i].Id}" > <div class="product_title_container"> <h3>${ products[i].Modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].Pris_per_dygn} kr/dygn </h4> </div> </div>`

            } 
            
            else if( products[i].Typ === "Större bil" ){

                large_cars_box.innerHTML += `<div class="product_info_boxes" class="${products[i].Prisklass}" id="${products[i].Id}" > <div class="product_title_container"> <h3>${ products[i].Modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].Pris_per_dygn} kr/dygn </h4> </div> </div>`

            } else {

                camper_cars_box.innerHTML += `<div class="product_info_boxes" class="${products[i].Prisklass}" id="${products[i].Id}" > <div class="product_title_container"> <h3>${ products[i].Modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].Pris_per_dygn} kr/dygn </h4> </div> </div>`

            }

            

        }

    } else if( filters.Has_filters === true){

        for (i in products) {

            console.log(products[i].Växellåda)

            if((products[i].Drivmedel === filters.Drivmedel || filters.Drivmedel === "Any" ) && (products[i].Växellåda === filters.Växellåda || filters.Växellåda === "Any" ) ){

                product_box.innerHTML += `<div class="products"> <p> ${ products[i].Modell} </p> <p> ${ products[i].Drivmedel } </p> <p> ${ products[i].Växellåda } </p> </div>`

            }
        }
    }
}

function filter_products(){


    var filters = {

            "Has_filters": true,
            "Typ": typ_input,
            "Drivmedel": drivmedel_input.value,
            "Växellåda": växellåda_input.value,
            "Drivning": drivning_input,
            "Saten": saten_input,
            "Dorrar": dorrar_input,
            "Forbrukning_max": forbrukning_max_input,
            "Forbrukning_min": forbrukning_min_input,
            "Pris_per_dygn_max": pris_per_dygn_max_input, 
            "Pris_per_dygn_min": pris_per_dygn_min_input
    }

    console.log(filters)


    add_products( filters )

}

add_products( { "Has_filters": false } )