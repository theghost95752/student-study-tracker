import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import SubjectForm from './SubjectForm';
import SubjectCard from './SubjectCard';

function App() {
  const [subjects, setSubjects] = useState([]);

  const addSubject = (name, hours) => {
    const newSubject = {id: Date.now(), name, hours, done: false};
    setSubjects([...subjects, newSubject]);
  };

  const toggleDone = (id) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, done: !s.done } : s));
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  }
  

  return (
    <div className="App">
       <h1 className='sss'>Student Study Tracker</h1>
       <div className='form'>
        <h2>Input form</h2>
       </div>
       <p>Enter a subject:</p>
       <SubjectForm addSubject={addSubject} />

      <div className='mySubject'>
        <h2>My subjects</h2>
      </div>
       {subjects.length === 0 ? (
        <p>No subjects added yet!</p>
       ): (
        subjects.map(sub => (
          <SubjectCard key={sub.id} subject={sub} onToggle={toggleDone} onDelete={deleteSubject} />
        ))
       )}
    </div>
  );
}

export default App;
