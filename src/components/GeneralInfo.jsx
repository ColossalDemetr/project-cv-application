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
            <div>
                <h2>General info</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="first-name">First name:
                        <input 
                            type="text"
                            value={inputFirstName}
                            onChange={handleFirstName} 
                            id="first-name"
                        />
                    </label>

                    <label htmlFor="email">Email:
                        <input 
                            type="email"
                            value={inputEmail}
                            onChange={handleEmail} 
                            id="email"
                        />
                    </label>        

                    <label htmlFor="phone">Phone number:
                        <input 
                            type="tel"
                            value={inputPhoneNumber}
                            onChange={handlePhoneNumber} 
                            id="phone"
                        />
                    </label>

                    <button type="submit">Submit</button>
                </form>

            </div>
        );
    } else {
        return (
            <div>
                <h2>General info</h2>
                <p>First name: <b>{inputFirstName}</b></p>
                <p>Email: <b>{inputEmail}</b></p>
                <p>Phone number: <b>{inputPhoneNumber}</b></p>
                <button 
                    type="button" 
                    className="edit-btn" 
                    onClick={handleEditGeneralInfo}>
                    Edit
                </button>
            </div>
        )
    }

}