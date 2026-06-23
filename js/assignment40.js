// start writing your code here. When you are done, try saving it into assignment40.js file.

function make_album(artist, title, tracks) {
  let album = {
    artist: artist,
    title: title
  };

  if (tracks !== undefined) {
    album.tracks = tracks
  }

  return album
}


let album1 = make_album("Atif Aslam", "Doorie")
let album2 = make_album("Arijit Singh", "Aashiqui 2")
let album3 = make_album("Taylor Swift", "1989")


let album4 = make_album("Ed Sheeran", "Divide", 16)

console.log(album1)
console.log(album2)
console.log(album3)
console.log(album4)