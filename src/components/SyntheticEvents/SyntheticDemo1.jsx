import axios from "axios";
import { useEffect, useState } from "react";

export function SyntheticDemo1() {
    const [users, setUsers] = useState([]);
    const [msg, setMsg] = useState("");
    const [errorClass, setErrorClass] = useState("");
    const [progressWidth, setProgressWidth] = useState({ width: "0%" });
    const [progressClass, setProgressClass] = useState("");
    const [progressMsg, setProgressMsg] = useState("");
    const [pan, setPan] = useState("");
    const [panMsg, setPanMsg] = useState("");

    function LoadUsers() {
        axios.get("users.json")
            .then(response => {
                setUsers(response.data);
            })
            .catch(err => console.error("Error loading users:", err));
    }

    function handleKeyUp(e) {
        const value = e.target.value.trim();
        if (value === "") {
            setMsg("");
            return;
        }

        const user = users.find(item => item.user_name === value);
        if (user) {
            setMsg("User Name Taken - Try Another");
            setErrorClass("text-danger");
        } else {
            setMsg("User Name Available");
            setErrorClass("text-success");
        }
    }

    function handlePasswordChange(e) {
        const val = e.target.value;
        if (val === "") {
            setProgressMsg("");
            setProgressWidth({ width: "0%" });
            return;
        }

        if (val.match(/^(?=.*[A-Z])\w{4,15}$/)) {
            setProgressMsg("Strong");
            setProgressWidth({ width: "100%" });
            setProgressClass("progress-bar text-white progress-bar-striped progress-bar-animated bg-success");
        } else if (val.length < 4) {
            setProgressMsg("Poor");
            setProgressWidth({ width: "40%" });
            setProgressClass("progress-bar text-white progress-bar-striped progress-bar-animated bg-danger");
        } else {
            setProgressMsg("Weak");
            setProgressWidth({ width: "70%" });
            setProgressClass("progress-bar text-white progress-bar-striped progress-bar-animated bg-warning");
        }
    }

    function handlePanFocus() {
        setPanMsg("eg: ABCDE1234F");
    }

    function handlePanBlur() {
        setPanMsg("");
        setPan(pan.toUpperCase());
    }

    function handlePanChange(e) {
        setPan(e.target.value);
    }

    useEffect(() => {
        LoadUsers();
    }, []);

    return (
        <div className="container-fluid">
            <h1>Register New User</h1>
            <dl className="w-25">
                <dt>User Name</dt>
                <dd>
                    <input className="form-control" type="text" onKeyUp={handleKeyUp} />
                </dd>
                <dd className={errorClass}>{msg}</dd>

                <dt>Password</dt>
                <dd>
                    <input onKeyUp={handlePasswordChange} className="form-control" type="password" />
                </dd>
                <dd className="progress">
                    <div style={progressWidth} className={progressClass}>{progressMsg}</div>
                </dd>

                <dt>Your PAN Number</dt>
                <dd>
                    <input 
                        type="text" 
                        onChange={handlePanChange} 
                        onFocus={handlePanFocus} 
                        onBlur={handlePanBlur} 
                        value={pan} 
                        className="form-control" 
                    />
                </dd>
                <dd>{panMsg}</dd>
            </dl>
        </div>
    );
}
