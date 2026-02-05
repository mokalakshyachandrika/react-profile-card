import "./App.css"
function App() {
  return (
    <div className="container">
      
      <div className="card">

        <img 
          className="profile-img"
          src="https://i.pravatar.cc/150?img=10"
          alt="profile"
        />

        <h2>Lakshya Moka</h2>
        <h5>Java developer</h5>

        <p>
          Passionate about solving real world problems.
        </p>

        <div className="Expertise">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>AIML</span>
        </div>

        <div className="contact">
          <p>1234567890</p>
          <p> Hyderabad</p>
        </div>

      </div>

    </div>
  )
}

export default App
