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

    var products = data.products;

    small_cars_box.innerHTML = ``
    large_cars_box.innerHTML = ``
    camper_cars_box.innerHTML = ``



    if( filters.has_filters === false){

        for (i in products) {

            const car_div = `<div class="product_info_boxes" class="${products[i].prisklass}" id="${products[i].id}" > <div class="product_title_container"> <h3>${ products[i].modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].pris_per_dygn} kr/dygn </h4> </div> </div>`

            if( products[i].typ === "Mindre bil" ){

                small_cars_box.innerHTML +=  car_div

            }
            
            else if( products[i].typ === "Större bil" ){

                large_cars_box.innerHTML += car_div

            } else {

                camper_cars_box.innerHTML += car_div

            }

        }

    } else if( filters.has_filters === true){

        for (i in products) {

            const car_div = `<div class="product_info_boxes" class="${products[i].prisklass}" id="${products[i].id}" > <div class="product_title_container"> <h3>${ products[i].modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].pris_per_dygn} kr/dygn </h4> </div> </div>`

            if( products[i].typ === filters.typ || filters.typ=== "none" ){

                if( products[i].drivmedel === filters.drivmedel || filters.drivmedel === "none" ){

                    if( products[i].vaxellada === filters.vaxellada || filters.vaxellada === "none" ){

                        if( products[i].drivning === filters.drivning || filters.drivning === "none" ){

                            if( products[i].saten === filters.saten || filters.saten === "none" ){

                               if( products[i].dorrar === filters.dorrar || filters.dorrar === "none" ){

                                    if( products[i].typ === "Mindre bil" ){

                                        small_cars_box.innerHTML +=  car_div

                                    }
                                    
                                    else if( products[i].typ === "Större bil" ){

                                        large_cars_box.innerHTML += car_div

                                    } else {

                                        camper_cars_box.innerHTML += car_div

                                    }
                                
                    
                
                                } 

                    
                
                            }

                    
                
                        }
                    
                
                    }
                
                }
                
            }
        }
    }
}

function filter_products(){


    var filters = {

            "has_filters": true,
            "typ": typ_input.value,
            "drivmedel": drivmedel_input.value,
            "vaxellada": växellåda_input.value,
            "drivning": drivning_input.value,
            "saten": saten_input.value,
            "dorrar": dorrar_input.value,
            "forbrukning_max": forbrukning_max_input.value,
            "forbrukning_min": forbrukning_min_input.value,
            "pris_per_dygn_max": pris_per_dygn_max_input.value, 
            "pris_per_dygn_min": pris_per_dygn_min_input.value
    }


    add_products( filters )

}

add_products( { "has_filters": false } )