import type { newsDataType } from "../../types/news"
import  './style.css'
function News(props:newsDataType) {
  return (
    <>
    <div className="newsWrapper">
        <p>{props.time.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}</p>
        <a href={props.link} className={props.isImportant ? "important-news" : "basic-news"}>{props.title}</a>
    </div>
    </>
  )
}

export default News
