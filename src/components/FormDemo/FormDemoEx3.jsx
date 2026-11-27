export function FormDemo() {

    function handleSubmit(e) {
        e.preventDefault();
        let formData = new FormData(e.target);
        console.log({
            UserName: formData.get('UserName'),
            Age: parseInt(formData.get('Age')),
            City: formData.get('City')
        });
    }
    return (
        <div className="container-fluid">
            <form onSubmit={handleSubmit}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" name="UserName" /></dd>
                    <dt>Age</dt>

                    <dd><input type="number" name="Age" /></dd>
                    <dt>City</dt>

                    <dd>
                        <select name="City">
                            <option>Select City</
                            option>
                            <option>Delhi</option>
                            <option>Hyd</option>
                        </select>
                    </dd>
                </dl>
                <button>Submit</button>
            </form>
        </div>
    )
}