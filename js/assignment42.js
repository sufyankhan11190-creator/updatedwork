// start writing your code here. When you are done, try saving it into assignment42.js file.
let magicians = ["Ali", "Zain", "Ahmed"]

const make_great = (magicians)=> {
    magicians[0] = magicians[0] + " the Great"
    magicians[1] = magicians[1] + " the Great"
    magicians[2] = magicians[2] + " the Great"
}

const show_magicians = (magicians)=> {
    console.log(magicians[0])
    console.log(magicians[1])
    console.log(magicians[2])
}

make_great(magicians)
show_magicians(magicians)