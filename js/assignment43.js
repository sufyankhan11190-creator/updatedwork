// start writing your code here. When you are done, try saving it into assignment43.js file.

let magicians = ["Ali", "Zain", "Ahmed"];

const make_great=(magicians)=>{
return magicians.map(name=>name + " the great")
}

const showmagicians=(magicians)=>{
    console.log(magicians)
}

let greatmagicians = make_great([...magicians]) 
 
showmagicians(magicians)
showmagicians(greatmagicians)
