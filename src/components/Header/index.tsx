import './style.css'
//import {  } from '../../../type/mainPage'


const Header = () =>{

  return (
    <header className='header'>
        <div className='container'>
            <div className="logo">
              <a href="/">
                <svg
                  xmlns="http://w3.org"
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  style={{ width: '25px', height: '25px', marginTop: '10px' }}
                  fill="none"
                  stroke="#000000"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </a>  
              <span>MoneySmart</span>
            </div>
            <nav className='nav'>
                <ul className='nav-list'>
                    <li><a href='/'>Головна</a></li>
                    <li><a href='/teaching'>Навчання</a></li>               
                    <li><a href='/tools'>Інструменти</a></li>
                    <li><a href='/about'>Про нас</a></li>
                </ul>
            </nav>
            <div className='reg-div'>
                <button className="btn btn-primary">
                  Увійти
                </button>
                <button className="btn btn-second">
                  <b>Реєстрація</b>
                </button>
            </div>
        </div>
    </header>
  )
}


export default Header;
