import '../components/NavBar.css';
import CartWidget from './CartWidget';

const NavBar = () =>{
    return(
        <>
        <nav className='nav-style'>
        <a href="" >
            <img src="../nuna-icon.jpg" alt="Inicio" className="style1"/>
        </a>
        <a href="" alt="Nosotros" className='anchor-style'>Nosotros</a>
        <a href="" alt="" className='anchor-style'>Productos</a>
        <a href="" alt="" className='anchor-style'>Contacto</a>
        <CartWidget/>
        </nav>
        </>
    )
}

export default NavBar