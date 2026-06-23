// start writing your code here. When you are done, try saving it into assignment19.js file.

let invite = ["hamza", "ali", "hadi"]

invite[0] = "shayan"

invite.unshift("talal")
invite.splice(2, 0, "zayan")
invite.push("zain")

console.log("Invited guests:")
console.log(invite)


console.log("I am inviting " + invite.length + " people to dinner.")