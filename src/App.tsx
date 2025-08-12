import './App.css'
import News from './components/News'
import newsData from './fixtures/newsData.json'
import blogsDate from './fixtures/blogsData.json'
import Blogs from './components/Blog'
function App() {
  return (
    <>
    <div className='news-block'>
    {
      newsData.map(object => {
      return <News key={object.id} {...object} time = {new Date(object.time)} />
      })}
    </div>
    <div>
      {
        blogsDate.map(element => {
          return <Blogs key={element.id} {...element}/>
        })
      }
    </div>
    </>
  )
}

export default App
