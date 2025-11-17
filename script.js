
function ToyCar(color, price, scale, spoiler) {
    this.brand = "Chevrolet";
    this.model = "2016 Camaro";
    this.color = color;
    this.price = price;
    this.scale = scale;

    // extra details based on website
    this.upc = "680334698793";
    this.manufacturer = "Jada Toys";
    this.material = "Diecast Metal";
    this.vehicleType = "muscle car";
    this.packaging = "Window Box";
    this.hasSpoiler = spoiler === "true"; 
    this.year = 2016;

    
    this.describe = function () {
        return `${this.color} ${this.model} (${this.scale}) - $${this.price}`;
    };
}


function ToyCar(color, price, scale, spoiler) {
    this.brand = "Chevrolet";
    this.model = "2016 Camaro";
    this.color = color;
    this.price = price;
    this.scale = scale;

    // extra details based on website
    this.upc = "680334698793";
    this.manufacturer = "Jada Toys";
    this.material = "Diecast Metal";
    this.vehicleType = "muscle car";
    this.packaging = "Window Box";
    this.hasSpoiler = spoiler === "true"; 
    this.year = 2016;

    
    this.describe = function () {
        return `${this.color} ${this.model} (${this.scale}) - $${this.price}`;
    };
}


let btn = document.getElementById("createBtn");
let display = document.getElementById("carDisplay");

btn.addEventListener("click", function () {

    // grabbing user inputs
    let c = document.getElementById("colorInput").value;
    let p = document.getElementById("priceInput").value;
    let s = document.getElementById("scaleInput").value;
    let sp = document.getElementById("spoilerInput").value;

    // making a new toy car object
    let newCar = new ToyCar(c, p, s, sp);

    // creating a card to show the object
    let card = document.createElement("div");
    card.className = "car-card";

    // this is just a simple output of the object properties
    card.innerHTML = `
        <h3>${newCar.model}</h3>
        <p><strong>Color:</strong> ${newCar.color}</p>
        <p><strong>Price:</strong> $${newCar.price}</p>
        <p><strong>Scale:</strong> ${newCar.scale}</p>
        <p><strong>Brand:</strong> ${newCar.brand}</p>
        <p><strong>Manufacturer:</strong> ${newCar.manufacturer}</p>
        <p><strong>Spoiler Included:</strong> ${newCar.hasSpoiler}</p>
        <p><i>${newCar.describe()}</i></p>
    `;

    display.appendChild(card);
});
