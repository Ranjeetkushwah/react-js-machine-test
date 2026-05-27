
function sumEven(arr){
  return arr.filter(num=> num%2==0).reduce((sum,num)=>sum+num,0)
}

function isAnagram (a,b){
    return a.toLowerCase().split("").sort().join("") ===b.toLowerCase().split("").sort().join("")
}


function factorial(n){
    if(n<=1)
        return 1
    return n*factorial(n-1)
}

function captializeWords(str){
    return str.split(" ").map(word=>
        word.charAt(0).toUppercase()+word.slice(1).join(" ")
    )
}