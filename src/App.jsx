

import { BrowserRouter, Route, Routes } from 'react-router-dom';
function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<home />}/>
      <Route path="/Users" element={<Users />}/>
    </Routes>
    </BrowserRouter>
  );

}

export default App
