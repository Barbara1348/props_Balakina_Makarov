
import './App.css'
import UserProfile from './pages/components/UserProfile/UserProfile'

function App() {
  
  return (
    <>
      <div>
        <UserProfile
          username="Кот"
          email="cat@yandex.ru"
          avatar="./public/cat1.jpg"
          isVerified={true}
        />
        <UserProfile
          username="Тигр"
          email="tiger@mail.ru"
          avatar="./public/tiger1.jpg"
          isVerified={false}
        />
      </div>
    </>
  )
}

export default App
