import { useState } from "react";
import Field from "./Field.jsx";

export default function Education() {
    const [inputSchool, setInputSchool] = useState('');
    const [inputDegree, setInputDegree] = useState('');
    const [inputStartDateOfStudy, setInputStartDateOfStudy] = useState('');
    const [inputEndDateOfStudy, setInputEndDateOfStudy] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    function handleSchool(e) {
        setInputSchool(e.target.value)
    }

    function handleDegree(e) {
        setInputDegree(e.target.value)
    }

    function handleStartDateOfStudy(e) {
        setInputStartDateOfStudy(e.target.value);
    }

    function handleEndDateOfStudy(e) {
        setInputEndDateOfStudy(e.target.value);
    }

    function handleSubmit(e) {
        e.preventDefault()
        setIsSubmitted(true);
    }

    function handleEditEducation() {
        setIsSubmitted(false);
    }



    if (!isSubmitted) {
        return(
            <div className="fieldFull fieldE">
                <h2>Education</h2>

                <form onSubmit={handleSubmit}>

                    <div className="field fieldEducation">
                        <Field 
                            id="school"
                            text="School: "
                            type="text"
                            value={inputSchool}
                            onChange={handleSchool}
                        />

                        <Field 
                            id="degree"
                            text="Degree: "
                            type="text"
                            value={inputDegree}
                            onChange={handleDegree}
                        />  
   
                        <div className="datesWrapper">
                            <Field 
                                id="startStudy"
                                text="Start date of study: "
                                type="date"
                                value={inputStartDateOfStudy}
                                onChange={handleStartDateOfStudy}
                            />

                            <Field 
                                id="endStudy"
                                text="End date of study: "
                                type="date"
                                value={inputEndDateOfStudy}
                                onChange={handleEndDateOfStudy}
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
                <h2>Education</h2>
                <p>School attended: <b>{inputSchool}</b></p>
                <p>Degree: <b>{inputDegree}</b></p>
                <p><i>Dates of study:</i> <br /> <br />
                    Start: <b>{inputStartDateOfStudy}</b>,
                    End: <b>{inputEndDateOfStudy}</b> 
                
                </p>
                <button 
                    type="button" 
                    onClick={handleEditEducation}
                    className="edit-btn btn">
                    Edit
                </button>
            </div>
        )
    }
}