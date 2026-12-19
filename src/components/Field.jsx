export default function Field({id, text, type, value, onChange}) {
    if (type === 'textarea') {
        return (
            <div>
                <label htmlFor={id}>{text}
                    <textarea 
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