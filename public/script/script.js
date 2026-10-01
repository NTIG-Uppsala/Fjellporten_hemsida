// Divar för fordonen och ett felmeddelanden om dem saknas
const small_cars_box = document.getElementById("small_cars_container")
const large_cars_box = document.getElementById("large_cars_container")
const camper_cars_box = document.getElementById("camper_cars_container")
const error_message_box = document.getElementById("error_message_container")
// Inputtaggar tittar om vilka filter har valts
const type_input = document.getElementById("type_input")
const fuel_input = document.getElementById("fuel_input")
const gearbox_input = document.getElementById("gearbox_input")
const pricerange_input = document.getElementById("pricerange_input")
const drive_input = document.getElementById("drive_input")
const seats_input = document.getElementById("seats_input")
const doors_input = document.getElementById("doors_input")
const price_per_day_min_input = document.getElementById("price_day_min_input")
const price_per_day_max_input = document.getElementById("price_day_max_input")
// Booleans för om moms-knappen är aktiv eller filtret liknar fordon
let moms_is_activated = true;
let follows_filters = true;

const toggle = document.getElementById("toggle");

if (localStorage.moms === "true") {
    toggle.checked = true;
    // changermoms
} else if (localStorage.moms === "false") {
    toggle.checked = false;
    moms_is_activated = false;
}


toggle.addEventListener("change", () => {
    if (toggle.checked === true) {
        localStorage.moms = "true";
    } else if (toggle.checked === false) {
        localStorage.moms = "false";
    }
});
// Hämtar information från json filerna
async function add_products(filters, price_filters) {

    const products_response = await fetch("/script/products.json")
    const products_data = await products_response.json()

    const type = await fetch("/script/type.json")
    const type_data = await type.json()

    const gearbox = await fetch("/script/gearbox.json")
    const gearbox_data = await gearbox.json()

    const pricerange = await fetch("/script/pricerange.json")
    const pricerange_data = await pricerange.json()

    const fuel = await fetch("/script/fuel.json")
    const fuel_data = await fuel.json()

    let products = products_data.products;

    //Jämför JSON filar för att få fram rätt information
    for (let v of products) {
        if (type_data.type[v.type] != undefined) {
            v.type = type_data.type[v.type].type;
        }
        if (gearbox_data.gearbox[v.gearbox] != undefined) {
            v.gearbox = gearbox_data.gearbox[v.gearbox].gearbox;
        }
        if (pricerange_data.pricerange[v.pricerange] != undefined) {
            v.pricerange = pricerange_data.pricerange[v.pricerange].pricerange;
        }
        if (fuel_data.fuel[v.fuel] != undefined) {
            v.fuel = fuel_data.fuel[v.fuel].fuel;
        }
    }

    // Tömmer några divar

    small_cars_box.innerHTML = ``
    large_cars_box.innerHTML = ``
    camper_cars_box.innerHTML = ``

    // När funtionen kallas första gången är filters false, och filters är ej igång.

    if (filters.has_filters === false) {

        for (i in products) {

            let product_price = get_product_price(i, products)

            let product_price_per_week = get_product_price_for_week(i, products)

            let car_div = get_product_div(i, products, product_price, product_price_per_week)

            let camper_div = get_camper_div(i, products, product_price, product_price_per_week)

            add_products_to_page(i, products, car_div, camper_div)

        }

        // Vilka produkter som ska visas filtreras

    } else if (filters.has_filters === true) {

        for (i in products) {

            //För fram information om fordonen och definerar de från JSON filerna
            let product_price = get_product_price(i, products)

            let product_price_per_week = get_product_price_for_week(i, products)

            let car_div = get_product_div(i, products, product_price, product_price_per_week)

            let camper_div = get_camper_div(i, products, product_price, product_price_per_week)

            follows_filters = true;

            // Definerar parametrar baserat på produkterna i JSON filen
            for (const [product_param, product_value] of Object.entries(products[i])) {

                // Definerar filter parametrar
                for (const [filter_param, filter_value] of Object.entries(filters)) {

                    // Tittar om produkterna delar samma parametrar som filtret
                    if (product_param === filter_param) {

                        // Om produkterna inte delar samma värde som filtret så visas inget
                        if (product_value != filter_value && filter_value != "none") {

                            follows_filters = false

                        }
                    }
                }
            }

            // Om produkternas värde är samma som filtrernas så skapas produkten och läggs up på webbplatsen
            if (follows_filters === true) {

                if (product_price >= Number(price_filters.price_per_day_min)) {

                    if (product_price <= Number(price_filters.price_per_day_max)) {

                        add_products_to_page(i, products, car_div, camper_div, product_price, product_price_per_week)

                    }

                }
            }

        }
    }

    hide_unused_boxes()
}

// Definerar produkters attributer när sidan för laddar
async function add_product_attributes() {

    const products_response = await fetch("/script/products.json")
    const products_data = await products_response.json()

    const type = await fetch("/script/type.json")
    const type_data = await type.json()

    const gearbox = await fetch("/script/gearbox.json")
    const gearbox_data = await gearbox.json()

    const pricerange = await fetch("/script/pricerange.json")
    const pricerange_data = await pricerange.json()

    const fuel = await fetch("/script/fuel.json")
    const fuel_data = await fuel.json()

    let products = products_data.products;

    for (let v of products) {
        if (type_data.type[v.type] != undefined) {
            v.type = type_data.type[v.type].type;
        }
        if (gearbox_data.gearbox[v.gearbox] != undefined) {
            v.gearbox = gearbox_data.gearbox[v.gearbox].gearbox;
        }
        if (pricerange_data.pricerange[v.pricerange] != undefined) {
            v.pricerange = pricerange_data.pricerange[v.pricerange].pricerange;
        }
        if (fuel_data.fuel[v.fuel] != undefined) {
            v.fuel = fuel_data.fuel[v.fuel].fuel;
        }
    }
    console.log(products);

    // Skapar valen för de specificerade attributerna av bilarna
    listOfTypes = [];

    // Bil typen
    for (let type of type_data.type) {
        listOfTypes.push(type.type); // få ut namnet på typen
    }

    optionsHTML = '<option value="none" selected>Välj biltyp</option>';
    for (let type of listOfTypes) {
        optionsHTML += '<option value="' + type + '">' + type + '</option>';
    }
    document.getElementById("type_input").innerHTML = optionsHTML;

    listOffuel = [];

    // Drivmedel typen
    for (let fuel of fuel_data.fuel) {
        listOffuel.push(fuel.fuel); // få ut namnet på drivmedel
    }

    optionsHTML = '<option value="none" selected>Välj drivmedel</option>';
    for (let fuel of listOffuel) {
        optionsHTML += '<option value="' + fuel + '">' + fuel + '</option>';
    }
    document.getElementById("fuel_input").innerHTML = optionsHTML;

    // Växel typen
    listOfgearbox = [];
    for (let gearbox of gearbox_data.gearbox) {
        listOfgearbox.push(gearbox.gearbox); // få ut namnet på drivmedel
    }

    optionsHTML = '<option value="none" selected>Välj växling</option>';
    for (let gearbox of listOfgearbox) {
        optionsHTML += '<option value="' + gearbox + '">' + gearbox + '</option>';
    }
    document.getElementById("gearbox_input").innerHTML = optionsHTML;

    // Budget typen
    listOfpricerange = [];
    for (let pricerange of pricerange_data.pricerange) {
        listOfpricerange.push(pricerange.pricerange); // få ut namnet på växellåda
    }

}

// Alla parametrar som krävs för hemsidans filtrering
function filter_products() {

    let filters = {

        "has_filters": true,
        "type": type_input.value,
        "fuel": fuel_input.value,
        "gearbox": gearbox_input.value,
        "drive": drive_input.value,
        "seats": seats_input.value,
        "doors": doors_input.value

    }

    let price_filters = {

        "price_per_day_max": price_per_day_max_input.value,
        "price_per_day_min": price_per_day_min_input.value

    }

    add_products(filters, price_filters)

}

// Kollar om moms är aktiverad eller inte
function change_moms() {

    if (moms_is_activated) {

        moms_is_activated = false

        filter_products()


    } else if (!moms_is_activated) {

        moms_is_activated = true

        filter_products()

    }
}

// Tar emot en produkt pris och retunerar ett nyt pris med moms
function get_product_price(i, products) {

    moms = 1.25

    let product_price = -1;

    if (moms_is_activated) {

        product_price = Math.round(products[i].price_per_day * moms)

    } else {

        product_price = products[i].price_per_day

    }

    return product_price

}

// Gör samma sak som den ovan men för priset per veckan istället i popup-sen
function get_product_price_for_week(i, products) {

    moms = 1.25

    let product_price_per_week = -1;

    if (moms_is_activated) {

        product_price_per_week = Math.round(products[i].price_per_week * moms)

    } else {

        product_price_per_week = products[i].price_per_week

    }

    return product_price_per_week

}

// Fyllar i popup-divsen med information om fordonet
function get_product_div(i, products, product_price, product_price_per_week) {

    const car_div = `<article class="product_info_boxes" id="${products[i].id}" > <div class="pop_up"> <p> Växellåda: ${products[i].gearbox} </p> <p> Drivmedel: ${products[i].fuel} </p> <p> Drivning: ${products[i].drive} </p> <p> Säten: ${products[i].seats}st </p> <p> Dörrar: ${products[i].doors}st </p> <p>  Markfrigång: ${products[i].ground_clearance}mm </p> <p> Baggage: ${products[i].luggage} </p> <p> Förbrukning: ${products[i].fuel_consumption} l/mil </p> <p> Pris/dygn: ${product_price} kr </p> <p> Pris/vecka: ${product_price_per_week} kr </p> <p> Självrisk: ${products[i].deductible} kr </p> </div> <div class="${products[i].pricerange}_product_title_container_gradient product_title_container" >  <h3>${products[i].model}</h3> </div> <div class="product_info_boxes_price"> <h4> ${product_price} kr/dygn </h4> </div> </article>`


    return car_div

}

// Fyllar i popup-divsen med information specifikt om husbilarna (camper)
function get_camper_div(i, products, product_price, product_price_per_week) {

    const camper_div = `<article class="product_info_boxes" id="${products[i].id}" > <div class="camper_pop_up"> <p> Typ av husbil: ${products[i].type_specific} </p> <p> Växellåda: ${products[i].gearbox} </p> <p> Drivmedel: ${products[i].fuel} </p> <p> Drivning: ${products[i].drive} </p> <p> Säten: ${products[i].seats}st </p> <p> Dörrar: ${products[i].doors}st </p> <p>  Markfrigång: ${products[i].ground_clearance}mm </p> <p> Baggage: ${products[i].luggage} </p> <p> Förbrukning: ${products[i].fuel_consumption} l/mil </p> <p> Pris/dygn: ${product_price} kr </p> <p> Pris/vecka: ${product_price_per_week} kr </p> <p> Självrisk: ${products[i].deductible} kr </p> </div> <div class="${products[i].pricerange}_product_title_container_gradient product_title_container" >  <h3>${products[i].model}</h3> </div> <div class="product_info_boxes_price"> <h4> ${product_price} kr/dygn </h4> </div> </article>`


    return camper_div

}

// Lägger till produktdivarna på hemsidan
function add_products_to_page(i, products, car_div, camper_div) {

    if (products[i].type === "Mindre bil") {

        small_cars_box.innerHTML += car_div

    }

    else if (products[i].type === "Större bil") {

        large_cars_box.innerHTML += car_div

    }

    else if (products[i].type === "Husbil") {

        camper_cars_box.innerHTML += camper_div

    }


}

// Sidan responsivitet för om produkten inte visas
function hide_unused_boxes() {

    if (small_cars_box.innerHTML === ``) {

        small_cars_box.parentElement.style.display = "none"

    } else {

        small_cars_box.parentElement.style.display = "flex"

    }

    if (large_cars_box.innerHTML === ``) {

        large_cars_box.parentElement.style.display = "none"

    } else {

        large_cars_box.parentElement.style.display = "flex"

    }

    if (camper_cars_box.innerHTML === ``) {

        camper_cars_box.parentElement.style.display = "none"

    } else {

        camper_cars_box.parentElement.style.display = "flex"

    }

    if (small_cars_box.innerHTML === `` && large_cars_box.innerHTML === `` && camper_cars_box.innerHTML === ``) {

        error_message_box.style.display = "flex"

    } else {

        error_message_box.style.display = "none"

    }

}

add_products({ "has_filters": false }, {})