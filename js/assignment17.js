// start writing your code here. When you are done, try saving it into assignment17.js file.

let invite = ["hamza", "ali", "hadi"]

console.log(invite[0] + " can't make it to dinner")


invite[0] = "shayan"

console.log("I found a bigger table so I am inviting more people")


invite.unshift("talal")
invite.splice(2, 0, "zayan")
invite.push("zain")


console.log("Sorry guys, I can only invite two people for dinner.")

while (invite.length > 2) {
    let removedGuest = invite.pop()
    console.log("Sorry " + removedGuest + ", I can't invite you to dinner.")
}


console.log("Still invited guests:")

console.log("Hi " + invite[0] + ", you are still invited to dinner.")
console.log("Hi " + invite[1] + ", you are still invited to dinner.")


invite.pop()
invite.pop()


console.log("\nFinal guest list:", invite)