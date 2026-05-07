import { useState } from 'react';
import { useEffect } from 'react';
import CardAttori from './components/CardAttori'

const API_URL = 'https://lanciweb.github.io/demo/api/actresses/';

function App() {
  const [listaAttrici, setListaAttrici] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        return response.json();
      })
      .then((attrici) => {
        setListaAttrici(attrici);
      })
  }, []);



  return (
    <div className='app-container'>
    <div className='container py-5'>
      <h1 className='title text-center mb-5'>Best Actress</h1>

      <div className='row g-4'>
        {listaAttrici.map((attrici) => (
          <div className="col-12 col-md-6 col-lg-4" key={attrici.id}>
            <CardAttori attrici={attrici}/>
          </div>
        ))}
      </div>
    </div >
    </div>
  );
}
export default App;
