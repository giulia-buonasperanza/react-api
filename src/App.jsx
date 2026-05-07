import { useState } from 'react';
import { useEffect } from 'react';

const API_URL = 'https://lanciweb.github.io/demo/api/actresses/';

function App() {
  const [listaAttrici, setListaAttric] = useState([]);




  return (
    <div className='container '>
      <h1>Best Actress</h1>

      <div className='row'>
        <CardAttori />
      </div>

    </div >
  );
}
export default App;
