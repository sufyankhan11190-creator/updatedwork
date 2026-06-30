// start writing your code here. When you are done, try saving it into assignment44.js file.

const make_sandwich=(...items)=>{
        console.log("sandwich order: ")

        for(let i=0;i<items.length;i++){
                console.log(items[i])
        }
           
}

make_sandwich("Cheese", "Tomato")

make_sandwich("Chicken", "Lettuce", "Mayo")

make_sandwich("Beef", "Cheese", "Tomato", "Onion", "Sauce")