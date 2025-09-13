import React, { useEffect, useState, useRef } from 'react';
import { BASE_URL } from '../Config';
import './TrainerStudentMapping.css';

const TrainerStudentMapping = () => {
  const [courses, setCourses] = useState([]);
  const [trainers, setTrainers] = useState([]); // Will be array of objects { fullName, trainerId }
  const [students, setStudents] = useState([]);
  const [mappings, setMappings] = useState([]);

  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState(''); // Trainer name
  const [selectedTrainerId, setSelectedTrainerId] = useState(null); // Numeric
  const [studentInput, setStudentInput] = useState('');

  const [showStudentDropdown, setShowStudentDropdown] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [showTrainerDropdown, setShowTrainerDropdown] = useState(false);

  const [editingIndex, setEditingIndex] = useState(null);

  // Filtering mapped records by student
  const [filterStudent, setFilterStudent] = useState('');
  const [debouncedFilter, setDebouncedFilter] = useState('');

  const containerRef = useRef(null);

  useEffect(() => {
    fetchCourses();
    fetchTrainers();
    fetchStudents();
    fetchMappings();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedFilter(filterStudent.trim());
    }, 300);
    return () => clearTimeout(handler);
  }, [filterStudent]);

  const fetchCourses = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/course`);
      const data = await res.json();
      setCourses(data.map(c => c.name || c.title || 'Unnamed Course'));
    } catch {
      setCourses(['Full Stack', 'React JS', '3D Design']);
    }
  };

  const fetchTrainers = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/trainer`);
      const data = await res.json();
      setTrainers(data); // Array with fullName and trainerId fields
    } catch {
      setTrainers([{ fullName: 'Alice Johnson', trainerId: 5000 }, { fullName: 'Bob Smith', trainerId: 5001 }]);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/student`);
      const data = await res.json();
      setStudents(data.map(s => s.name || 'Unknown'));
    } catch {
      setStudents(['Ram', 'Priya', 'Sita']);
    }
  };

  const fetchMappings = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/mapping`);
      const data = await res.json();
      setMappings(data);
    } catch {
      setMappings([]);
    }
  };

  const getSelectedStudents = () =>
    studentInput.split(',').map(s => s.trim()).filter(Boolean);

  const getLastStudentToken = () => {
    const tokens = studentInput.split(',');
    return tokens[tokens.length - 1].trim().toLowerCase();
  };

  const filteredStudentSuggestions = students.filter(
    s =>
      s.toLowerCase().startsWith(getLastStudentToken()) &&
      !getSelectedStudents().some(sel => sel.toLowerCase() === s.toLowerCase())
  );

  const filteredCourseSuggestions = courses.filter(c =>
    c.toLowerCase().includes(selectedCourse.toLowerCase())
  );

  const filteredTrainerSuggestions = trainers.filter(t =>
    t.fullName.toLowerCase().includes(selectedTrainer.toLowerCase())
  );

  const onStudentInputChange = e => {
    setStudentInput(e.target.value);
    setShowStudentDropdown(true);
  };

  const onSelectStudentSuggestion = name => {
    let tokens = studentInput.split(',');
    tokens[tokens.length - 1] = ` ${name}`;
    const newInput = tokens.join(',').trim().replace(/^,/, '') + ', ';
    setStudentInput(newInput);
    setShowStudentDropdown(false);
  };

  const onCourseInputChange = e => {
    setSelectedCourse(e.target.value);
    setShowCourseDropdown(true);
  };

  const onSelectCourse = val => {
    setSelectedCourse(val);
    setShowCourseDropdown(false);
  };

  const onTrainerInputChange = e => {
    setSelectedTrainer(e.target.value);
    setShowTrainerDropdown(true);
    // Find and set matching trainerId
    const trainer = trainers.find(t => t.fullName === e.target.value);
    setSelectedTrainerId(trainer ? trainer.trainerId : null);
  };

  const onSelectTrainer = val => {
    setSelectedTrainer(val);
    setShowTrainerDropdown(false);
    // Set the trainer's numeric trainerId
    const trainer = trainers.find(t => t.fullName === val);
    setSelectedTrainerId(trainer ? trainer.trainerId : null);
  };

  // Also update selectedTrainerId if name matches (cover paste/by edit)
  useEffect(() => {
    const trainer = trainers.find(t => t.fullName === selectedTrainer);
    setSelectedTrainerId(trainer ? trainer.trainerId : null);
  }, [selectedTrainer, trainers]);

  // Close dropdowns on click outside the container
  useEffect(() => {
    const onClickOutside = e => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowStudentDropdown(false);
        setShowCourseDropdown(false);
        setShowTrainerDropdown(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const resetForm = () => {
    setSelectedCourse('');
    setSelectedTrainer('');
    setSelectedTrainerId(null);
    setStudentInput('');
    setEditingIndex(null);
  };

  // Save mapping
  const assignTrainer = async () => {
    const trimmedCourse = selectedCourse.trim();
    const trimmedTrainer = selectedTrainer.trim();
    const studentsArray = getSelectedStudents();

    if (!trimmedCourse || !trimmedTrainer || !selectedTrainerId || studentsArray.length === 0) {
      alert('Please select a course, a trainer, and at least one student.');
      return;
    }

    const mapping = {
      course: trimmedCourse,
      trainer: trimmedTrainer,
      trainerId: selectedTrainerId,
      students: studentsArray,
      date: new Date().toLocaleDateString(),
      status: 'Active',
    };

    try {
      let res;
      if (editingIndex !== null) {
        const existingMapping = mappings[editingIndex];
        res = await fetch(`${BASE_URL}/api/mapping/${existingMapping.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...mapping, id: existingMapping.id }),
        });
      } else {
        res = await fetch(`${BASE_URL}/api/mapping`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mapping),
        });
      }
      if (!res.ok) throw new Error('Failed to save mapping');
      await fetchMappings();
      alert(editingIndex !== null ? 'Mapping updated!' : 'Mapping saved!');
      resetForm();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleEdit = index => {
    const mapping = mappings[index];
    setSelectedCourse(mapping.course);
    setSelectedTrainer(mapping.trainer);
    setSelectedTrainerId(mapping.trainerId);
    setStudentInput(mapping.students.join(', ') + ', ');
    setEditingIndex(index);
  };

  const handleRemove = async index => {
    const mapping = mappings[index];
    if (!mapping?.id) {
      alert('Cannot remove mapping with invalid id.');
      return;
    }
    if (window.confirm('Are you sure you want to remove this mapping?')) {
      try {
        const res = await fetch(`${BASE_URL}/api/mapping/${mapping.id}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error('Failed to delete mapping');
        await fetchMappings();
        alert('Mapping removed!');
        resetForm();
      } catch (err) {
        alert(`Error deleting mapping: ${err.message}`);
      }
    }
  };

  // Filtering helpers
  function isStudentMatch(studentName, filter) {
    if (!filter) return true;
    const filterParts = filter.toLowerCase().split(' ').filter(Boolean);
    const lowerStudent = studentName.toLowerCase();
    return filterParts.every(part => lowerStudent.includes(part));
  }

  const filteredMappings = debouncedFilter
    ? mappings.filter(mapping =>
        mapping.students.some(studentName => isStudentMatch(studentName, debouncedFilter))
      )
    : mappings;

  return (
    <div className="mapping-container" ref={containerRef}>
      <h2>Trainer-Student Mapping</h2>

      <div
        className="mapping-form"
        style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}
      >
        {/* Students input */}
        <div style={{ position: 'relative', flex: '1 1 300px', minWidth: 280 }}>
          <input
            type="text"
            aria-label="Students input"
            placeholder="Type student names, separated by commas"
            value={studentInput}
            onChange={onStudentInputChange}
            onFocus={() => setShowStudentDropdown(true)}
            autoComplete="off"
            style={{ width: '100%', boxSizing: 'border-box' }}
          />
          {showStudentDropdown && filteredStudentSuggestions.length > 0 && (
            <ul
              role="listbox"
              className="autocomplete-dropdown"
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                maxHeight: 200,
                overflowY: 'auto',
                backgroundColor: 'white',
                border: '1px solid #ccc',
                zIndex: 10,
                margin: 0,
                padding: 0,
                listStyle: 'none',
              }}
            >
              {filteredStudentSuggestions.map((s, i) => (
                <li
                  key={i}
                  role="option"
                  tabIndex={-1}
                  onMouseDown={e => {
                    e.preventDefault(); // Prevent input losing focus
                    onSelectStudentSuggestion(s);
                  }}
                  style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Course input */}
        <div style={{ position: 'relative', flex: '0 0 200px', minWidth: 200 }}>
          <input
            type="text"
            aria-label="Course input"
            placeholder="Select Course"
            value={selectedCourse}
            onChange={onCourseInputChange}
            onFocus={() => setShowCourseDropdown(true)}
            autoComplete="off"
            style={{ width: '100%', boxSizing: 'border-box', padding: '6px' }}
          />
          {showCourseDropdown && filteredCourseSuggestions.length > 0 && (
            <ul
              role="listbox"
              className="autocomplete-dropdown"
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                maxHeight: 200,
                overflowY: 'auto',
                backgroundColor: 'white',
                border: '1px solid #ccc',
                zIndex: 10,
                margin: 0,
                padding: 0,
                listStyle: 'none',
              }}
            >
              {filteredCourseSuggestions.map((c, i) => (
                <li
                  key={i}
                  role="option"
                  tabIndex={-1}
                  onMouseDown={e => {
                    e.preventDefault();
                    onSelectCourse(c);
                  }}
                  style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Trainer input */}
        <div style={{ position: 'relative', flex: '0 0 200px', minWidth: 200 }}>
          <input
            type="text"
            aria-label="Trainer input"
            placeholder="Select Trainer"
            value={selectedTrainer}
            onChange={onTrainerInputChange}
            onFocus={() => setShowTrainerDropdown(true)}
            autoComplete="off"
            style={{ width: '100%', boxSizing: 'border-box', padding: '6px' }}
          />
          {showTrainerDropdown && filteredTrainerSuggestions.length > 0 && (
            <ul
              role="listbox"
              className="autocomplete-dropdown"
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                maxHeight: 200,
                overflowY: 'auto',
                backgroundColor: 'white',
                border: '1px solid #ccc',
                zIndex: 10,
                margin: 0,
                padding: 0,
                listStyle: 'none',
              }}
            >
              {filteredTrainerSuggestions.map((t, i) => (
                <li
                  key={i}
                  role="option"
                  tabIndex={-1}
                  onMouseDown={e => {
                    e.preventDefault();
                    onSelectTrainer(t.fullName);
                  }}
                  style={{ padding: '8px 12px', cursor: 'pointer' }}
                >
                  {t.fullName} (ID: {t.trainerId})
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          onClick={assignTrainer}
          aria-label={editingIndex !== null ? 'Save changes' : 'Assign trainer'}
          style={{
            height: 36,
            padding: '0 16px',
            cursor: 'pointer',
            backgroundColor: editingIndex !== null ? '#28a745' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            userSelect: 'none',
          }}
        >
          {editingIndex !== null ? 'Save Changes' : 'Assign Trainer'}
        </button>

        {editingIndex !== null && (
          <button
            onClick={resetForm}
            aria-label="Cancel edit"
            style={{
              height: 36,
              padding: '0 16px',
              cursor: 'pointer',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              userSelect: 'none',
              marginLeft: 8,
            }}
          >
            Cancel
          </button>
        )}
      </div>

      <div style={{ marginTop: 16 }}>
        <input
          type="text"
          aria-label="Filter mappings by student name"
          placeholder="Filter mapped records by student name..."
          value={filterStudent}
          onChange={e => setFilterStudent(e.target.value)}
          style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
        />
      </div>

      <div style={{ marginTop: 24 }}>
        <h3>
          Mapped Trainer Records {debouncedFilter ? `(Filtered by "${debouncedFilter}")` : ''}
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }} aria-label="Mapped Trainer Records Table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Trainer</th>
              <th>Trainer ID</th>
              <th>Students</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMappings.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: 12 }}>
                  No matching records found.
                </td>
              </tr>
            ) : (
              filteredMappings.map((m, i) => (
                <tr key={i}>
                  <td>{m.course}</td>
                  <td>{m.trainer}</td>
                  <td>{m.trainerId || 'N/A'}</td>
                  <td>{m.students.join(', ')}</td>
                  <td>{m.date}</td>
                  <td>{m.status || 'Active'}</td>
                  <td>
                    <button onClick={() => handleEdit(i)} className="action-btn edit-btn" aria-label={`Edit mapping ${i + 1}`}>Edit</button>{' '}
                    <button onClick={() => handleRemove(i)} className="action-btn remove-btn" aria-label={`Remove mapping ${i + 1}`}>Remove</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrainerStudentMapping;
