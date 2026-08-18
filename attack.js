async function callAPI() {
for(let i = 0;i<10000;i++) {
    const answer = await fetch('http://localhost:1000/hello')
    console.log(answer)
}
}


callAPI()
