import { useState } from "react";
import Field from "./Field";

export default function Experience() {
    const [inputCompanyName, setInputCompanyName] = useState('');
    const [inputCompanyTitle, setInputCompanyTitle] = useState('');
    const [inputResponsibilities, setInputResponsibilities] = useState('');
    const [inputStartDate, setInputStartDate] = useState('');
    const [inputEndDate, setInputEndDate] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    function handleCompanyName(e) {
        setInputCompanyName(e.target.value);
    };
    function handleCompanyTitle(e) {
        setInputCompanyTitle(e.target.value);
    };
    function handleResponsibilities(e) {
        setInputResponsibilities(e.target.value);
    };
    function handleStartDate(e) {
        setInputStartDate(e.target.value);
    };
    function handleEndDate(e) {
        setInputEndDate(e.target.value);
    };
    
    function handleSubmitted(e) {
        e.preventDefault();
        setIsSubmitted(true)
    };

    function handleChanges() {
        setIsSubmitted(false);
    }



    if (!isSubmitted) {
        return(
            <div className="fieldFull fieldEXP">
                <h2>Commercial Experience</h2>

                <form onSubmit={handleSubmitted}>
                    <div className="field fieldExperience">
                        <Field 
                            id="company-name"
                            text="Company name: "
                            type="text"
                            value={inputCompanyName}
                            onChange={handleCompanyName}
                        />

                        <Field 
                            id="position"
                            text="Position title: "
                            type="text"
                            value={inputCompanyTitle}
                            onChange={handleCompanyTitle}
                        />

                        <Field 
                            id="responsibilities"
                            text="Responsibilities due to title: "
                            type="textarea"
                            value={inputResponsibilities}
                            onChange={handleResponsibilities}
                        />

                        <Field 
                            id="startExperienceDate"
                            text="Start date of work: "
                            type="date"
                            value={inputStartDate}
                            onChange={handleStartDate}
                        />    

                        <Field 
                            id="endExperienceDate"
                            text="End date of work: "
                            type="date"
                            value={inputEndDate}
                            onChange={handleEndDate}
                        />  
                    </div>


                    <button type="submit" className="submit-btn btn">Submit</button>  
                </form>
                                          

            </div>
        );
    } else {
        return(
            <div className="fieldFull fieldDone">
                <h2>Commercial Experience</h2>
                <p>Company name:  <b>{inputCompanyName}</b></p>
                <p>Position title: <b>{inputCompanyTitle}</b></p>
                <p>Responsibilities due to title: <b>{inputResponsibilities}</b></p>
                <p>Dates of work: <br />
                    Start: <b>{inputStartDate}</b>,
                    End: <b>{inputEndDate}</b> 
                
                </p>
                <button 
                    type="button" 
                    onClick={handleChanges}
                    className="edit-btn btn">
                    Edit
                </button>
            </div>
        )
    }

}