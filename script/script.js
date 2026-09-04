
const small_cars_box = document.getElementById("small_cars_container")
const large_cars_box = document.getElementById("large_cars_container")
const camper_cars_box = document.getElementById("camper_cars_container")

const typ_input = document.getElementById("type_input")
const drivmedel_input = document.getElementById("drivmedel_input")
const vaxellada_input = document.getElementById("vaxellada_input")
const drivning_input = document.getElementById("drivning_input")
const saten_input = document.getElementById("saten_input")
const dorrar_input = document.getElementById("dorrar_input")

const pris_per_dygn_min_input = document.getElementById("price_day_min_input")
const pris_per_dygn_max_input = document.getElementById("price_day_max_input")

var moms_is_activated = false;


async function add_products(filters){

    // Hämtar information från json

    const response = await fetch("/script/products.json")
    const data = await response.json()

    var products = data.products;

    // Tömmer några divar

    small_cars_box.innerHTML = ``
    large_cars_box.innerHTML = ``
    camper_cars_box.innerHTML = ``

    // när funtionen kallas första gången är filters false, och filters är ej igång.

    if( filters.has_filters === false){

        for (i in products) {
            // Innehåller rutona med modellnamn och pris sammt hover pop-upsen
            const car_div = `<div class="product_info_boxes" class="${products[i].prisklass}" id="${products[i].id}" > <div class="pop_up"> <p> Växellåda: ${products[i].växellåda} </p> <p> Drivmedel: ${products[i].drivmedel} </p> <p> Drivning: ${products[i].drivning} </p> <p> Säten: ${products[i].säten}st </p> <p> Dörrar: ${products[i].dörrar}st </p> <p> Markfrigång: ${products[i].markfrigång}mm </p> <p> Bagage: ${products[i].bagage} </p> <p> Förbrukning: ${products[i].förbrukning} </p> <p> Pris/dygn: ${products[i].pris_per_dygn} </p> <p> Pris/vecka: ${products[i].pris_per_vecka} </p> <p> Självrisk: ${products[i].självrisk} </p> </div> <div class="product_title_container">  <h3>${ products[i].modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${products[i].pris_per_dygn} kr/dygn </h4> </div> </div>`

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

            var product_price = get_product_price(i, products)

            console.log(product_price)
            

            // Innehåller rutona med modellnamn och pris sammt hover pop-upsen
            const car_div = `<div class="product_info_boxes" class="${products[i].prisklass}" id="${products[i].id}" > <div class="pop_up"> <p> Växellåda: ${products[i].växellåda} </p> <p> Drivmedel: ${products[i].drivmedel} </p> <p> Drivning: ${products[i].drivning} </p> <p> Säten: ${products[i].säten}st </p> <p> Dörrar: ${products[i].dörrar}st </p> <p> Markfrigång: ${products[i].markfrigång}mm </p> <p> Bagage: ${products[i].bagage} </p> <p> Förbrukning: ${products[i].förbrukning} </p> <p> Pris/dygn: ${products[i].pris_per_dygn} </p> <p> Pris/vecka: ${products[i].pris_per_vecka} </p> <p> Självrisk: ${products[i].självrisk} </p> </div> <div class="product_title_container">  <h3>${ products[i].modell }</h3> </div> <div class="product_info_boxes_price"> <h4> ${product_price} kr/dygn </h4> </div> </div>`
            // Släpper bara igeom de produkter som upfyller alla kriterier
            if( products[i].typ === filters.typ || filters.typ=== "none" ){

                if( products[i].drivmedel === filters.drivmedel || filters.drivmedel === "none" ){

                    if( products[i].växellåda === filters.vaxellada || filters.vaxellada === "none" ){

                        if( products[i].drivning === filters.drivning || filters.drivning === "none" ){

                            if( products[i].säten === filters.saten || filters.saten === "none" ){

                                if( products[i].dörrar === filters.dorrar || filters.dorrar === "none" ){

                                        if(parseInt(filters.pris_per_dygn_min) <= product_price && product_price <= parseInt(filters.pris_per_dygn_max)){

                                            if( products[i].typ === "Mindre bil" ){

                                                small_cars_box.innerHTML += car_div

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
}

function filter_products(){
    
    // Alla parametrar som krävs för hemsidas filtrering
    var filters = {

            "has_filters": true,
            "typ": typ_input.value,
            "drivmedel": drivmedel_input.value,
            "vaxellada": vaxellada_input.value,
            "drivning": drivning_input.value,
            "saten": saten_input.value,
            "dorrar": dorrar_input.value,
            "pris_per_dygn_max": pris_per_dygn_max_input.value, 
            "pris_per_dygn_min": pris_per_dygn_min_input.value
    }

    add_products( filters )

}

function change_moms(){

    if(moms_is_activated){

        moms_is_activated = false

        filter_products()

        console.log(moms_is_activated)


    } else if(!moms_is_activated){

        moms_is_activated = true

        filter_products()

        console.log(moms_is_activated)

    }


}

function get_product_price(i, products){

    moms = 1.25

    var product_price = 10;

    if(moms_is_activated){

        product_price = products[i].pris_per_dygn * moms

    } else{

        product_price = products[i].pris_per_dygn

    }

    return product_price

}

add_products( { "has_filters": false } )
                                