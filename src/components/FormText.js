import React, {useState} from 'react'


export default function FormText(props) {
const onClicks=()=>{
    console.log("hogia")
    let upperText = text.toUpperCase();
    setText(upperText)
    props.showAlert("Converted to Upper Case", "success")

}
const LockClicks=()=>{
    console.log("hogia")
    let upperText = text.toLowerCase();
    setText(upperText)
    props.showAlert("Converted to Lower Case", "success")


}
const onClickclear=()=>{
    console.log("hogia")
    let upperText = "";
    setText(upperText)
    props.showAlert("Successfully clear the text", "success")


}
const onChanges=(event)=>{
    console.log("changes")
    setText(event.target.value)
}
const [text, setText]= useState('')

  return (
    <>
<div className="mb-3" style ={{color: props.mode ==='dark'?'white':'black'}}>
    <h1>{props.heading}</h1>
  <textarea className="form-control" value={text} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode ==='dark'?'white':'black'}} onChange={onChanges} id="Mybox" rows="8"></textarea>
  <button disabled={text.length===0} className="btn bg-primary text-light mx-3 my-3y" onClick={onClicks}>Conver to UpperCase</button> 
  
  <button disabled={text.length===0} className="btn bg-primary text-light mt-3 my-3 mx-3" onClick={LockClicks}>Conver to LowerCase</button>
  <button disabled={text.length===0} className="btn bg-primary text-light mx-3 my-3 mt-3" onClick={onClickclear}> Clear Text</button>

  
</div>
<div className="Contanier" style ={{color: props.mode==='dark'?'white':'black'}}>
  <h2>Your Text Summary</h2>
  <p>Words: {text.split(" ").filter((element)=>{return element.length!==0}).length} <br /> Characters: {text.length}</p>
  <p>Time to Read: {0.08 * text.split(" ").filter((element)=>{return element.length!==0}).length}</p>
  <h3>Preview</h3>
  <p>{text.length>0?text:"Nothing to Preview"}</p>
</div>
</>
  )
}
