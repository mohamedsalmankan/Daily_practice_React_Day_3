import './index.css'

const BlogItem = props => {
  const {blogsList} = props
  const {id, title, description, publishedDate} = blogsList
  return (
    <li className="BlogItem-container">
      <div className="flex">
        <h1 className="heads">{title}</h1>
        <p className="date">{publishedDate}</p>
      </div>
      <p className="para">{description}</p>
    </li>
  )
}

export default BlogItem
