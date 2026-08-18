import Studentcard from "./components/Studentcard";


function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Student Profile Cards</h1>
      <div style={{ display: "flex",  justifyContent: "center", alignItems: "flex-start",gap: "20px",  flexWrap: "wrap", }}>
        <Studentcard
          image="https://wallpapers.com/images/hd/cool-profile-picture-ld8f4n1qemczkrig.jpg"
          name="Nattu"
          department="Information Technology"
          cgpa="8.9"
        />

        <Studentcard
          image="https://wallpapers.com/images/hd/cool-profile-picture-ld8f4n1qemczkrig.jpg"
          name="Rohit"
          department="Information Technology"
          cgpa="9.3"
        />
      </div>
    </div>

  );
}

export default App;