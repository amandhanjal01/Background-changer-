import React from 'react'

const Colorchanger = () => {
 
 const BlueChanger = () => {
    
    let changeblue = document.querySelector('.btn.btn-primary.my-3.mx-2');
    document.body.style.backgroundColor = "blue";
}

const Graychanger =()=>{
     let changegray = document.querySelector('.btn.btn-seondary.my-3.mx-2');
    document.body.style.backgroundColor = "Gray";

}

const Greenchanger =()=>{
        let changegreen = document.querySelector('.btn.btn-sucess.my-3.mx-2');
    document.body.style.backgroundColor = "Green";

}

const Redchanger =()=>{
       let changered = document.querySelector('.btn.btn-danger.my-3.mx-2');
    document.body.style.backgroundColor = "red";

}

const Yellowchanger =()=>{
       let changeyellow = document.querySelector('.btn.btn-warning.my-3.mx-2');
    document.body.style.backgroundColor = "yellow";

}

const skybluechanger =()=>{
       let changeskyblue = document.querySelector('.btn.btn-info.my-3.mx-2');
    document.body.style.backgroundColor = "skyblue";

}

const whitechanger =()=>{
       let changewhite = document.querySelector('.btn.btn-light.my-3.mx-2');
    document.body.style.backgroundColor = "white";

}

const blackchanger =()=>{
       let changedark = document.querySelector('.btn.btn-dark.my-3.mx-2');
    document.body.style.backgroundColor = "black";

}





  return (
    
 <div className='Container'>

<button type="button" class="btn btn-primary my-3 mx-2" onClick={BlueChanger}>Blue</button>
<button type="button" class="btn btn-secondary my-3 mx-2" onClick={Graychanger}>Gray</button>
<button type="button" class="btn btn-success my-3 mx-2" onClick={Greenchanger}>Green</button>
<button type="button" class="btn btn-danger my-3 mx-2" onClick={Redchanger}>Red</button>
<button type="button" class="btn btn-warning my-3 mx-2"onClick={Yellowchanger}>Yellow</button>
<button type="button" class="btn btn-info my-3 mx-2" onClick={skybluechanger}>Skyblue</button>
<button type="button" class="btn btn-light my-3 mx-2" onClick={whitechanger}>White</button>
<button type="button" class="btn btn-dark my-3 mx-2" onClick={blackchanger}>Black</button>

      
    </div>
  )
}

export default Colorchanger







