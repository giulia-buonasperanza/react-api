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
    <div className='container '>
      <h1>Best Actress</h1>

      <div className='row'>
        {listaAttrici.map((attrici) => (
          <div className="card col-4" key={attrici.id}>
            <CardAttori attrici={attrici}/>
          </div>
        ))}
      </div>
    </div >
  );
}
export default App;
