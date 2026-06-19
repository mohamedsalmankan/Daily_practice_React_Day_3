import BlogItem from '../BlogItem'
import './index.css'

const BlogList = props => {
  const {blogsList} = props

  return (
    <ul className="BlogList-container">
      {blogsList.map(eachItem => (
        <BlogItem key={eachItem.id} blogsList={eachItem} />
      ))}
    </ul>
  )
}

export default BlogList
