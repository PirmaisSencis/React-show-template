import type { blogDataType } from '../../types/blog'
import  './style.css'
function Blogs(props:blogDataType) {
  return (
    <>
    <div className='blogWrapper'>
    <h3>{props.title}</h3>
    <p>{props.date}</p>
    <p>{props.info}</p>
    <a href={props.link}>{props.linkText}</a>
    </div>
    </>
  )
}

export default Blogs