import {useRef} from 'react';
import './focusInput.css';
function FocusInput(){
    const inputRef = useRef(null);

    const handleFocus = () =>{
        inputRef.current.focus();
    };
    const handleClear =() =>{
        inputRef.current.value = '';
        inputRef.current.focus ();
    };

    return(
        <>
        <div className="focus-app">
            <h1>Focus Input Example</h1>
            <input type="text" ref={inputRef} placeholder="Click the button to focus me!" />
            <button onClick={handleFocus}>Focus Input</button>
            <button onClick={handleClear}>Clear Input</button>
        </div>
        </>
    )
}
export default FocusInput;