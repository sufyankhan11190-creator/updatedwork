// start writing your code here. When you are done, try saving it into assignment32.js file.

current_users=["Ali","Sara","Ahmed","Taha","Jawad"]
new_users=["Ali","Talal","Ahmed","Zain","Yousuf"]

let current_users_lower = current_users.map(users=>users.toLowerCase())

for(i=0;i<new_users.length;i++){
    if(current_users_lower.includes(new_users[i].toLowerCase())){
        console.log(new_users[i] + " is already taken. Please enter a new username.");
         } else {
        console.log(new_users[i] + " is available.");
    }
}