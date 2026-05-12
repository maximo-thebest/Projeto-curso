import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./componentes/Header";
import Main from "./componentes/Main";
import Footer from "./componentes/Footer";

function App() {
  return (
    <BrowserRouter>
    <>
    <Header />
    <Routes>
      <Route path="*"element={<Erro />}/>
      <Route path="/"element={<Main />}/>
      <Route path="/sobreCurso"element={<SobreCurso />}/>
      <Route path="/disciplinaTecnicas"element={<DisciplinasTecnicas />}/>
      <Route path="/disciplinasCurriculares"element={<DisciplinasCurriculares />}/>
      <Route path="/equipe"element={<Equipe />}/>

      <Route path="disciplinaTecnica/:id"element={<ListarDisciplinaTecnica/>}/>
      <Route path="disciplinaCurricular/:id"element={<ListarDisciplinaCurricular/>}/>

      <Route path= "/equipe" element={<Equipe />} />

    </Routes>
    <Footer />
    </>
    </BrowserRouter> 
  );
}

export default App;
