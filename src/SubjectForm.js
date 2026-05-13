import React, { useState } from "react";

function SubjectForm({addSubject}) {
    /* set up useState for subjects array and form imputs */
    const [name, setName] = useState("");
    const [hours, setHours] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !hours) return;
        addSubject(name, hours);
        setName("");
        setHours("");
    };

    return (
        <form onSubmit={handleSubmit}>
        <input className="nameInput"
            type="text"
            placeholder="Subject name"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
        <input className="hoursInput"
            type="number"
            min="0"
            placeholder="Hours studied"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
        />
        <button type="submit" className="addBtn">Add subject</button>
        </form>
    )
}
export default SubjectForm;