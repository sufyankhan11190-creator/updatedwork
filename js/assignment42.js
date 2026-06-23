// start writing your code here. When you are done, try saving it into assignment42.js file.

let magicians = ["Ali", "Zain", "Ahmed"]

function make_great(magicians) {
    for (let i = 0; i < magicians.length; i++) {
        magicians[i] = magicians[i] + " the Great"
    }
}

function show_magicians(magicians) {
    for (let i = 0; i < magicians.length; i++) {
        console.log(magicians[i])
    }
}

make_great(magicians)
show_magicians(magicians)