export default function Field({id, text, type, value, onChange}) {
    if (id === 'responsibilities') {
        return (
            <div>
                <label htmlFor={id}>{text}
                    <textarea 
                        type={type}
                        value={value}
                        onChange={onChange} 
                        id={id}
                    />
                </label>
            </div>            
        );
    } else {
        return (
            <div>
                <label htmlFor={id}>{text}
                    <input 
                        type={type}
                        value={value}
                        onChange={onChange} 
                        id={id}
                    />
                </label>
            </div>

        )
    }

}