export default function Field({id, text, type, value, onChange}) {
    if (type === 'textarea') {
        return (
            <section className="sections">
                <label htmlFor={id} className="labels">{text}
                    <textarea 
                        value={value}
                        onChange={onChange} 
                        id={id}
                        className="inputs"
                    />
                </label>
            </section>            
        );
    } else {
        return (
            <section className="sections">
                <label htmlFor={id} className="labels">{text}
                    <input 
                        type={type}
                        value={value}
                        onChange={onChange} 
                        id={id}
                        className="inputs"
                    />
                </label>
            </section>
        );
    };
};