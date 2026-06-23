// start writing your code here. When you are done, try saving it into assignment45.js file.

function car_data(manufacturer,model,...options){
    let car={
        manufacturer:manufacturer,
        model:model
    }
     for (let i = 0; i < options.length; i += 2) {
        let key = options[i]
        let value = options[i + 1]
        car[key] = value
    }
      
   return car
   
}

let mycar =car_data(
    "Toyota",
    "Corolla",
    "color",
    "White",
    "year",
    2024
)
console.log(mycar)