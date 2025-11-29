import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const [notes, setNotes] = useState([]);
   
    const [note, setNote] = useState({ title: "", description: "", tag: "General" });
    
    const navigate = useNavigate();


    const fetchNotes = async (token) => {
        try {
            const res = await axios.get('http://localhost:5000/api/notes/fetchallnotes', {
                headers: { "auth-token": token }
            });
            setNotes(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    
    const handleClick = async (e) => {
        e.preventDefault(); 
        const token = localStorage.getItem('token');
        
        try {
           
            await axios.post('http://localhost:5000/api/notes/addnote', note, {
                headers: { "auth-token": token }
            });
            
           
            setNote({ title: "", description: "", tag: "General" }); 
            fetchNotes(token); 
            

        } catch (error) {
            console.log(error);
        }
    }

    // Input fields handle karne ke liye
    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setTimeout(() => {
                navigate('/login');
            }, 0);
        } else {
           console.log(fetchNotes)
        }
    }, [navigate])

    return (
        <div className='container'>
            {/* --- SECTION 1: ADD NOTE FORM --- */}
            <div className="card my-3 p-3">
                <h3>Add a Note</h3>
                <form>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input type="text" className="form-control" name="title" 
                            value={note.title} onChange={onChange} minLength={3} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" name="description" rows="3"
                            value={note.description} onChange={onChange} minLength={5} required></textarea>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Tag</label>
                        <input type="text" className="form-control" name="tag" 
                            value={note.tag} onChange={onChange} />
                    </div>
                    
                   
                    <button disabled={note.title.length < 3 || note.description.length < 5} 
                        type="submit" className="btn btn-primary" onClick={handleClick}>
                        Add Note
                    </button>
                </form>
            </div>

            {/* --- SECTION 2: DISPLAY NOTES --- */}
            <div className='row my-3'>
                <h3>Your Notes</h3>
                {notes.length === 0 && <p className="text-muted mx-2">No notes to display</p>}
                
                {notes.map((note) => (
                    <div className="col-md-4 mb-3" key={note._id}>
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className="card-title mb-0">{note.title}</h5>
                                    <span className="badge bg-secondary">{note.tag}</span>
                                </div>
                                <p className="card-text text-secondary">{note.description}</p>
                                <p className="card-text"><small className="text-muted">
                                    {new Date(note.date).toLocaleDateString()}
                                </small></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home