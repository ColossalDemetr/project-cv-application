import { useState } from "react";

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
            <div>
                <h2>Education</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="school">School: 
                        <input 
                            type="text"
                            value={inputSchool}
                            onChange={handleSchool} 
                            id="school"
                        />
                    </label>

                    <label htmlFor="degree">Degree:
                        <input 
                            type="text"
                            value={inputDegree}
                            onChange={handleDegree} 
                            id="degree"
                        />
                    </label>        

                    <label htmlFor="startStudy">Start date of study:
                        <input 
                            type="date"
                            value={inputStartDateOfStudy}
                            onChange={handleStartDateOfStudy} 
                            id="startStudy"
                        />
                    </label>

                    <label htmlFor="endStudy">End date of study:
                        <input 
                            type="date"
                            value={inputEndDateOfStudy}
                            onChange={handleEndDateOfStudy} 
                            id="endStudy"
                        />
                    </label>                    

                    <button type="submit">Submit</button>
                </form>

            </div>
        );
    } else {
        return (
            <div>
                <h2>Education</h2>
                <p>School attended: <b>{inputSchool}</b></p>
                <p>Degree: <b>{inputDegree}</b></p>
                <p>Dates of study: <br />
                    Start: <b>{inputStartDateOfStudy}</b>,
                    End: <b>{inputEndDateOfStudy}</b> 
                
                </p>
                <button 
                    type="button" 
                    onClick={handleEditEducation}>
                    Edit
                </button>
            </div>
        )
    }
}