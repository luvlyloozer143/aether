// mode
const toggle = document.getElementById("modeToggle")
toggle.onclick = ()=>{
    if(document.body.style.background=="white"){
        document.body.style.background="#000"
        document.body.style.color="#fff"
        toggle.innerText="Light"
    }else{
        document.body.style.background="white"
        document.body.style.color="black"
        toggle.innerText="Dark"
    }
}

// cart drawer
document.getElementById("orderBtn").onclick = ()=>{
    document.getElementById("cartDrawer").style.right="0px"
}

let cart = JSON.parse(localStorage.getItem("cart")||"[]")

document.querySelectorAll(".add").forEach(btn=>{
    btn.onclick=()=>{
        let item = btn.parentElement.innerText.replace("Add","").trim()
        cart.push(item)
        localStorage.setItem("cart",JSON.stringify(cart))
        loadCart()
    }
})

function loadCart(){
    document.getElementById("cartItems").innerHTML = cart.map(i=>"<li>"+i+"</li>").join("")
}
loadCart()

// cursor
const cursor=document.querySelector(".cursor")
const follower=document.querySelector(".cursor-follower")
document.addEventListener("mousemove",(e)=>{
    cursor.style.top=e.pageY+"px"
    cursor.style.left=e.pageX+"px"
    gsap.to(follower,{duration:.2,x:e.pageX,y:e.pageY})
})
