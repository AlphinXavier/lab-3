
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
