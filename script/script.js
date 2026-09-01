const product_box = document.getElementById("products_container")

async function add_products(){

    const response = await fetch("products.json")
    const data = await response.json()

    console.log(data.products)

    var products = data.products;

    for (var i = 0; i < products.length; i++) {

        console.log(products[i].name)

        product_box.innerHTML += `<div class="products"> <p> ${ products[i].Modell} </p> <p> ${ products[i].Typ } </p> </div>`

    }

}


add_products()