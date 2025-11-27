import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const ListaKomponens = ({ elemek }) => (
    <ol>
        {Object.values(elemek).map((elem, index) => (
            <li key={index}>
                {elem.name} - {elem.email} <br/><br/> {elem.body} <br/>
                <Link to={`/comment/${elem.id}`} style={{ textDecoration: 'none' }}>
                    <i className='bi bi-eye'></i>&nbsp;&nbsp; Részletek
                </Link>
            </li>
        ))}
    </ol>
);

export const Home = () => {
    const [adatok, setAdatok] = useState([]);

    useEffect(() => {
        fetch('https://harmadik.sulla.hu/Comment')
        .then((res) => (res.ok? res.json() : []))
        .then((tartalom) => setAdatok(tartalom));
    }, [])

    return (
        <div className="container">
            <div className="row m-5 p-5 border">
                <ListaKomponens elemek={adatok} />
            </div>
        </div>
    )
}

export default Home