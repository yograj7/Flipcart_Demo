import { useState } from "react"

export function FormDemo() {
    const [username, setUserName] = useState(null);
    const [age, setAge] = useState(0);

    function handleNameChange(e) {
        setUserName(e.target.value);
    }

    function handleAgeChange(e) {
        setAge(e.target.value);
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log({
            UserName: username,
            Age: parseInt(age)
        });
    }
    
    return (
        <div className="container-fluid">
            <form onSubmit={handleSubmit}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" onChange={handleNameChange} /></dd>

                    <dt>Age</dt>
                    <dd><input type="number" onChange={handleAgeChange} /></dd>
                </dl>
                <button>Submit</button>
            </form>
        </div>
    )
}