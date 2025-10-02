import React from 'react'
 function Alert(props) {
    const Capitalize = (word)=>{
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1); // ye alert me word k 1st letter ko capital krne k lie bnaya h
        

    }
  return ( // props.alert && ye syntx is lie use q k alert ham ne null set kia is me ye kaha h k agar hama alert null nahi h to ye pura execute krdo browser pr ye syntax aksar log use krte hen ye if else ka kam krta h 1 tarah s


       props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert"> 
  <strong>{Capitalize(props.alert.type)}</strong>:{props.alert.msg}
</div>
    
  )


}

export default Alert