import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import './CategoryCard.scss'

function CategoryCard({ category }) {
  return (
    <Card className="category-card h-100 border-0 shadow-sm">
      <div className="category-card__media">
        <Card.Img
          variant="top"
          src={category.image}
          alt={category.title}
          className="category-card__image"
          loading="lazy"
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="category-card__title mb-1">
          {category.title}
        </Card.Title>

        <Card.Subtitle className="category-card__slug text-muted mb-2">
          {category.slug}
        </Card.Subtitle>

        <Card.Text className="category-card__description text-secondary flex-grow-1">
          {category.description}
        </Card.Text>

        <Button variant="primary" size="sm" className="mt-3 w-100">
          Перейти
        </Button>
      </Card.Body>
    </Card>
  )
}

export default CategoryCard
