import Layout from '../Layout/index.tsx'
import './style.css'


const MainPage = () =>{

  return (
    <Layout>
      <div className='container'>
        <div className='text-div'>
          <h1>MoneySmart</h1>
          <h2><b>Розумні гроші -<br/>
              кращє майбутнє!</b></h2>
          <p>Навчайся, плануй, керуй<br/>
             своїми фінансами легко.</p>
          <button className="btn btn-start">
            <b>Почати</b>
          </button>
        </div>
        <div className='img-div'>
          <svg xmlns="http://w3.org" viewBox="0 0 240 210" width="480" height="420" fill="none">
            <g stroke="#1f1f1f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="64,68 148,18 184,78 90,78" fill="#ffffff" />
              <path d="M84,68 L143,33 C145,39 150,42 156,41 L172,68" />

              <path d="M48,60 C48,51 55,46 64,46 L176,46 C183,46 188,51 188,58 L188,74 L48,74 Z" fill="#ffffff" />

              <path d="M48,60 C48,66 53,70 61,70 L181,70 C189,70 194,75 194,83 L194,158 C194,167 187,174 178,174 L62,174 C54,174 48,168 48,160 Z" fill="#ffffff" />

              <path d="M198,104 L162,104 C151,104 144,111 144,121 C144,131 151,138 162,138 L198,138 C200,138 202,136 202,133 L202,109 C202,106 200,104 198,104 Z" fill="#ffffff" />
              <circle cx="161" cy="121" r="6.5" fill="#ffffff" />

              <path d="M10,171 L10,180 C10,185.5 20.5,190 33.5,190 C46.5,190 57,185.5 57,180 L57,171 Z" fill="#ffffff" />
              <path d="M10,161 L10,171 C10,176.5 20.5,181 33.5,181 C46.5,181 57,176.5 57,171 L57,161 Z" fill="#ffffff" />
              <ellipse cx="33.5" cy="161" rx="23.5" ry="9.5" fill="#ffffff" />

              <path d="M100,181 L100,190 C100,195.5 110.5,200 123.5,200 C136.5,200 147,195.5 147,190 L147,181 Z" fill="#ffffff" />
              <path d="M100,171 L100,181 C100,186.5 110.5,191 123.5,191 C136.5,191 147,186.5 147,181 L147,171 Z" fill="#ffffff" />
              <ellipse cx="123.5" cy="171" rx="23.5" ry="9.5" fill="#ffffff" />
            </g>
          </svg>
        </div>
        <div className='text2-div'>
          <p><b>Що ти знайдеш на платформі?</b></p>
        </div>
      </div>
    </Layout>
  )
}


export default MainPage;
