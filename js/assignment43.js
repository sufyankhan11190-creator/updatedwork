// start writing your code here. When you are done, try saving it into assignment43.js file.

let magicians = ["Ali", "Zain", "Ahmed"];


function make_great(magicians) {
    let greatMagicians = []

    for (let i = 0; i < magicians.length; i++) {
        greatMagicians.push(magicians[i] + " the Great")
    }

    return greatMagicians;
}

// Function to show magicians
function show_magicians(magicians) {
    for (let i = 0; i < magicians.length; i++) {
        console.log(magicians[i])
    }
}

// Create a copy and make great magicians
let greatMagicians = make_great([...magicians])

console.log("Original Magicians:")
show_magicians(magicians)

console.log("\nGreat Magicians:")
show_magicians(greatMagicians)