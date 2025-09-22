import './App.css'
import Post from './components/Post'

function App() {

  return (
    <main >
      <p>Hi</p>
      <Post author="Alice" body="This is Alice's post." />
      <Post author="Bob" body="This is Bob's post." />
    </main>
  )
}

export default App
