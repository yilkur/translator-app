import parrotImg from '../img/parrot.png'

const Header = () => (
  <header>
    <img className="parrot" src={parrotImg} alt="worldmap" />
    <div>
      <h1 id="main-title">PollyGlot</h1>
      <p id="slogan">Perfect Translation Every Time</p>
    </div>
  </header>
)

export default Header
