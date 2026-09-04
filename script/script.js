// Divar
const small_cars_box = document.getElementById("small_cars_container")
const large_cars_box = document.getElementById("large_cars_container")
const camper_cars_box = document.getElementById("camper_cars_container")
// Input taggar
const typ_input = document.getElementById("type_input")
const drivmedel_input = document.getElementById("drivmedel_input")
const vaxellada_input = document.getElementById("vaxellada_input")
const drivning_input = document.getElementById("drivning_input")
const saten_input = document.getElementById("saten_input")
const dorrar_input = document.getElementById("dorrar_input")
const price_per_day_min_input = document.getElementById("price_day_min_input")
const price_per_day_max_input = document.getElementById("price_day_max_input")
// boolians
let moms_is_activated = false;

async function add_products(filters){

    // Hämtar information från json

    const response = await fetch("/script/products.json")
    const data = await response.json()

    let products = data.products;

    // Tömmer några divar

    small_cars_box.innerHTML = ``
    large_cars_box.innerHTML = ``
    camper_cars_box.innerHTML = ``

    // när funtionen kallas första gången är filters false, och filters är ej igång.

    if( filters.has_filters === false){

        for (i in products) {

            product_price = get_product_price(i, products)

            let car_div = get_product_div(i, products, product_price)
             
            add_products_to_page(i, products, car_div)

        }

    // Vilka produkter som skall visas filtreras

    } else if( filters.has_filters === true){

        for (i in products) {

            let product_price = get_product_price(i, products)            

            let car_div = get_product_div(i, products, product_price)
            // Släpper bara igeom de produkter som upfyller alla kriterier
            if( products[i].type === filters.type || filters.type=== "none" ){

                if( products[i].fuel === filters.fuel || filters.fuel === "none" ){

                    if( products[i].gearbox === filters.gearbox || filters.gearbox === "none" ){

                        if( products[i].drive === filters.drive || filters.drive === "none" ){

                            if( products[i].seats === filters.seats || filters.seats === "none" ){

                                if( products[i].doors === filters.doors || filters.doors === "none" ){

                                        if(parseInt(filters.price_per_day_min) <= product_price && product_price <= parseInt(filters.price_per_day_max)){

                                            add_products_to_page(i, products, car_div, product_price)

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
    let filters = {

            "has_filters": true,
            "type": typ_input.value,
            "fuel": drivmedel_input.value,
            "gearbox": vaxellada_input.value,
            "drive": drivning_input.value,
            "seats": saten_input.value,
            "doors": dorrar_input.value,
            "price_per_day_max": price_per_day_max_input.value, 
            "price_per_day_min": price_per_day_min_input.value
    }

    add_products( filters )

}

// Kollar om moms är aktiverad eller inte
function change_moms(){

    if(moms_is_activated){

        moms_is_activated = false

        filter_products()


    } else if(!moms_is_activated){

        moms_is_activated = true

        filter_products()

    }
}

// Tar emot en produkts pris och retunerar ett nyt pris med moms
function get_product_price(i, products){

    moms = 1.25

    let product_price = -1;

    if(moms_is_activated){

        product_price = products[i].price_per_day * moms

    } else{

        product_price = products[i].price_per_day

    }

    return product_price

}

// Retunerar en budget eller premium div beroende på produktens pricerange
function get_product_div(i, products, product_price){

    const car_div_premium = `<div class="product_info_boxes" id="${products[i].id}" > <div class="pop_up"> <p> Växellåda: ${products[i].gearbox} </p> <p> Drivmedel: ${products[i].fuel} </p> <p> Drivning: ${products[i].drive} </p> <p> Säten: ${products[i].seats}st </p> <p> Dörrar: ${products[i].doors}st </p> <p>  Markfrigång: ${products[i].ground_clearance}mm </p> <p> Baggage: ${products[i].luggage} </p> <p> Förbrukning: ${products[i].fuel_consumption} l/mil </p> <p> Pris/dygn: ${products[i].price_per_day} kr </p> <p> Pris/vecka: ${products[i].price_per_week} kr </p> <p> Självrisk: ${products[i].deductible} kr </p> </div> <div class="premium_product_title_container" >  <h3>${ products[i].model }</h3> </div> <div class="product_info_boxes_price"> <h4> ${product_price} kr/dygn </h4> </div> </div>`
    const car_div_budget = `<div class="product_info_boxes" id="${products[i].id}" > <div class="pop_up"> <p> Växellåda: ${products[i].gearbox} </p> <p> Drivmedel: ${products[i].fuel} </p> <p> Drivning: ${products[i].drive} </p> <p> Säten: ${products[i].seats}st </p> <p> Dörrar: ${products[i].doors}st </p> <p> Markfrigång: ${products[i].ground_clearance}mm </p> <p> Baggage: ${products[i].luggage} </p> <p> Förbrukning: ${products[i].fuel_consumption} l/mil</p> <p> Pris/dygn: ${products[i].price_per_day} kr </p> <p> Pris/vecka: ${products[i].price_per_week} kr </p> <p> Självrisk: ${products[i].deductible} kr </p> </div> <div class="budget_product_title_container" >  <h3>${ products[i].model }</h3> </div> <div class="product_info_boxes_price"> <h4> ${product_price} kr/dygn </h4> </div> </div>`

    let car_div = ``

    if(products[i].pricerange == "budget"){

        car_div = car_div_budget

    }else if(products[i].pricerange == "premium"){

        car_div = car_div_premium

    }

    return car_div

}

// Lägger till produkt divarna på hemsidan
function add_products_to_page(i, products, car_div){

    if( products[i].type === "Mindre bil" ){

        small_cars_box.innerHTML +=  car_div

    }
    
    else if( products[i].type === "Större bil" ){

        large_cars_box.innerHTML += car_div

    } else {

        camper_cars_box.innerHTML += car_div
    }


}

add_products( { "has_filters": false } )
                                