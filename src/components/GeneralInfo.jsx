import Field from "./Field.jsx";
import { useState } from "react";

export default function GeneralInfo() {
    const [inputFirstName, setInputFirstName] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputPhoneNumber, setInputPhoneNumber] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    function handleFirstName(e) {
        setInputFirstName(e.target.value)
    }

    function handleEmail(e) {
        setInputEmail(e.target.value)
    }

    function handlePhoneNumber(e) {
        setInputPhoneNumber(e.target.value);

    }

    function handleSubmit(e) {
        e.preventDefault()
        setIsSubmitted(true);
    }

    function handleEditGeneralInfo() {
        setIsSubmitted(false);
    }


    if (!isSubmitted) {
        return(
            <div className="fieldFull fieldInfo">
                <h2>General info</h2>

                <form onSubmit={handleSubmit}>
                    <div className="field fieldGeneral">
                        <div className="generalwrap1">
                            <Field 
                                id="first-name"
                                text="First name: "
                                type="text"
                                value={inputFirstName}
                                onChange={handleFirstName}
                            />
                        </div>

                        <div className="generalwrap2">
                           <Field 
                                id="email"
                                text="Email"
                                type="email"
                                value={inputEmail}
                                onChange={handleEmail}
                            />    

                            <Field 
                                id="phone"
                                text="Phone number"
                                type="tel"
                                value={inputPhoneNumber}
                                onChange={handlePhoneNumber}
                            />                             
                        </div>
 
                    </div>                   

                    <button type="submit" className="submit-btn btn">Submit</button>

                </form>

            </div>
        );
    } else {
        return (
            <div className="fieldFull fieldDone">
                    <h2>General info</h2>
                    <p>First name: <b>{inputFirstName}</b></p>
                    <p>Email: <b>{inputEmail}</b></p>
                    <p>Phone number: <b>{inputPhoneNumber}</b></p>
                    <button 
                        type="button" 
                        onClick={handleEditGeneralInfo}
                        className="edit-btn btn">
                        Edit
                    </button>
            </div>
        )
    }

}