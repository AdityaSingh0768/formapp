import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  // const[firstName,setfirstName]=-useState("")
  // const[LasttName,setLastName]=useState("")
  //  function firstchangehanlder(event){
  //  // console.log(event.target.value) // event.target taregt the particular element on which changes taking place
  //   setfirstName(event.target.value) // it doestnt work immediately
  // }
  //  function  secondchangehanlder(event){
  //  // console.log(event.target.value)
  //   setLastName(event.target.value)
  //  }

  // HANDLING ALL STATES SIMULTANEOUSLY
  const [FormData, setformData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comments: "",
    isvisible: true,
    mode: "",
    favcar:""
  });
  // function changehanlder(event){
  //  setformData(prevformdata=>{
  //   return{
  //     ...prevformdata, [event.target.name]:event.target.value
  //   }
  //  })
  // }

  function changehanlder(event) {
    const { name, type, value, checked } = event.target;
    setformData((prevFormData) => {
      return {
        ...prevFormData,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }
  
   function submithandler(event){
   event.preventDefault()
   console.log(FormData);
   }
  return (
    <div className="App">
      <form onSubmit={submithandler}>
        <input
          type="text"
          placeholder="firstname"
          onChange={changehanlder}
          name="firstName"
          value={FormData.firstName}
        ></input>
        <br></br>
        <br></br>
        <input
          type="text"
          placeholder="Lastname"
          onChange={changehanlder}
          name="lastName"
          value={FormData.lastName} // explicitly giving the state
        ></input>
        <br></br>
        <br></br>
        <input
          type="email"
          placeholder="enter your email"
          name="email"
          onChange={changehanlder}
          value={FormData.email}
        ></input>
        <br></br>
        <textarea
          placeholder="Enter your commentd"
          onChange={changehanlder}
          name="comments"
          value={FormData.comments}
        ></textarea>

        <input
          type="checkbox"
          onChange={changehanlder}
          name="isvisible"
          id="isvisible"
          checked={FormData.isvisible}
        ></input>
        <label htmlFor="isvisible"> AM I VISIBLE </label>

        <fieldset>
          <input
            type="radio"
            onChange={changehanlder}
            name="mode"
            value="Online-mode" // ye wo value h jo button ke pass lgegi
            id="Online-mode"
          //  checked={FormData.mode === "Online-mode"}// this line is not mandatory
            // this line is not mandatory it is working without it here we already  given a value which store the label on which we clicked the element
            // this line is used to make sure that the radio button on we clicked is marked as true
          ></input>
          <label htmlFor="Online-mode">Online-Mode</label>

          <input
            type="radio"
            onChange={changehanlder}
            name="mode"
            value="Offline-mode"
            id="Offline-mode"
            checked={FormData.mode === "Offline-mode"}
          ></input>
          <label htmlFor="Offline-mode">Offine-Mode</label>
          <legend>MODE</legend>
        </fieldset>

      <label htmlFor="favcar">TELL ME YOUR FAVOURITE CAR</label>
      <br></br>
      <br></br>
      <select onChange={changehanlder}
        name="favcar"
        id="favcar"
        value={FormData.favcar}>
        
          <option  value="scorpio">scorpio</option>
           <option  value="BOLERO">BOLERO</option>
            <option  value="AUDI">AUDI</option>
             <option  value="BUGGATI">BUGGATI</option>
              <option  value="alto">alto</option>
        </select>

        {/* <input type="submit" value="submit"></input> // aise button banate h in react  */}
          <button  >SUBMIT</button> 
      </form>
    </div>
  );
}

export default App;

// flow
// phele time ui render hua to jo formdata me value h initiL WO AHOW HO RHI H  pr
// then jb bhi hm click kr rhe h kisi b button pr wha pr value update ho rhi h form data ke andr phir wo value render hote smaay update ho rhi h elment kr andr
// radiobutton ke name same honge to hm ek sath click nhi kr skte
// form  ke andr btn h to jb  submit button pr click krte h to  onsubmit naam ka event trigger hoga