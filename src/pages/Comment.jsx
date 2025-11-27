import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import '../App.css'

const ListaKomponens = ({ elem }) => (
        <li>{elem.name} - {elem.email} <br/><br/> {elem.body} <br/>
        <Link style={{ textDecoration: 'none' }} to="/">
        <i className='bi bi-arrow-left'></i>
        &nbsp;&nbsp; Vissza</Link></li>
);

export const Comment = () => {
    const [adat, setAdat] = useState([]);
    const params = useParams();
    const id = params.commentId;
    console.log(id);

    useEffect(() => {
        fetch(`https://harmadik.sulla.hu/Comment/${id}`)
        .then((res) => (res.ok? res.json() : []))
        .then((tartalom) => setAdat(tartalom));
    },[id])
    
    return (
        <div className="container">
            <div className="row m-5 p-5 border">
                <ListaKomponens elem={adat} />
            </div>
        </div>
    )
}

export default Comment