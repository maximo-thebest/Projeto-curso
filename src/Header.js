import {Link} from "react-router-dom"
function Header (){

    return (
        <header>

       <div className="headerTopo">
            <h1>Curso tecnico em desenvolvimento e sistemas</h1>
        </div>
        <nav className="headerMenu">
                <ul>
                    <li><Link to="*">Home</Link></li>
                    <li><Link to="/sobreCurso">Curso</Link></li>
                    <li><Link to="/disciplinasCurriculares">Disciplina Curricular</Link></li>
                    <li><Link to="/disciplinaTecnicas">Disciplina Tecnica</Link></li>
                    <li><Link to="/equipe">Equipe</Link></li>
                    <li><Link to="/ListarDisciplinaCurricular">ListarDisciplinaCurricular</Link></li>
                    <li><Link to="/ListarDisciplinaTecnica">ListarDisciplinaTecnica</Link></li>
                </ul>
            </nav>
           </header>
    )

}
export default Header;