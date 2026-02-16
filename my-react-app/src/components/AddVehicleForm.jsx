import { useState } from "react";

function AddVehicleForm() {
    const [name, setName] = useState("");
    const [numPlate, setNumPlate] = ("");
    const [error, setError] = ("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
        <>
            <UncontrolledExample />
            <form
                onSubmit={(e) => {
                e.preventDefault();
                const value = e.target.elements;
                console.log(value)
                }}>
                    <input
                        type = "text"
                        name = "Name"
                        value = {name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type = "number"
                        value = {numPlate}
                        onChange={(e) => setNumPlate(e.target.value)}
                    />

                    {error && <p>{error}</p>}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Loading ..." : "Book Service"}
                    </button>      
            </form>

            <EmailValidation />
        </> 
    );
}

export default AddVehicleForm;


function UncontrolledExample() {
    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            const value = e.target.elements[0].value;
            console.log(value)
            }
        }>
            <input type="text" placeholder="Type Something! " />
            <button type="submit">
                Submit
            </button>
        </form>
    );
}

function EmailValidation() {
    const [email, SetEmail] = useState("");

    const isValid = email.includes("@");

    return (
        <div>
            <h3>Email Val Form</h3>
            <input value={email}
            onChange={(e) => SetEmail(e.target.value)}
            placeholder="Enter Email" />

            {!isValid && email.length > 0 && (
                <p style={{ color : "red" }}>Invalid Email</p>
            )}

            <button disabled={isValid}>Submit</button>
        </div>
    );

}