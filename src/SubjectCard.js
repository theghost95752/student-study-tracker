import SubjectForm from "./SubjectForm";

function SubjectCard({ subject, onToggle, onDelete }){
    return(
        <div className="card">
            <h3>{subject.name}</h3>
            <p>{subject.hours} hours</p>
            <p>Status:{subject.done ? "Done" : "Not Done"}</p>
            <button onClick={() => onToggle(subject.id)} className="toggleBtn">Toggle done</button>
            <button onClick={() => onDelete(subject.id)} className="deleteBtn">Delete</button>
        </div>
        )
}
export default SubjectCard;