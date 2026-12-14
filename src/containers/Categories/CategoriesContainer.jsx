import { useCallback, useEffect, useState } from 'react'
import Alert from 'react-bootstrap/Alert'
import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import CategoryCard from '../../components/CategoryCard/CategoryCard.jsx'
import { fetchCategories } from '../../services/categoriesApi.js'
import './CategoriesContainer.scss'

function CategoriesContainer() {
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const handleReload = useCallback(() => {
    setReloadKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchCategories({ signal: controller.signal })
        setCategories(data)
      } catch (err) {
        if (err.name === 'AbortError') {
          return
        }
        setError(err.message || 'Не вдалося завантажити категорії.')
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadCategories()

    return () => controller.abort()
  }, [reloadKey])

  return (
    <section
      className="categories-section"
      aria-label="Категорії товарів із Fake API"
    >
      <Container className="categories-container">
        <div className="categories-container__header d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h1 className="categories-container__title mb-0">
                Категорії товарів
              </h1>
              {!isLoading && !error && (
                <Badge bg="primary" pill>
                  {categories.length}
                </Badge>
              )}
            </div>
            <p className="categories-container__subtitle mb-0 text-secondary">
              Дані завантажено з DummyJSON Fake API за допомогою React Bootstrap
            </p>
          </div>

          <Button
            variant="outline-dark"
            size="sm"
            onClick={handleReload}
            disabled={isLoading}
          >
            {isLoading ? 'Оновлення...' : 'Оновити'}
          </Button>
        </div>

        {isLoading && (
          <div
            className="categories-container__loader d-flex flex-column align-items-center justify-content-center py-5"
            role="status"
          >
            <Spinner animation="border" variant="dark" />
            <span className="mt-3 text-secondary">
              Завантаження категорій...
            </span>
          </div>
        )}

        {!isLoading && error && (
          <Alert
            variant="danger"
            className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-0"
          >
            <span>{error}</span>
            <Button variant="outline-danger" size="sm" onClick={handleReload}>
              Спробувати ще раз
            </Button>
          </Alert>
        )}

        {!isLoading && !error && (
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {categories.map((category) => (
              <Col key={category.id}>
                <CategoryCard category={category} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  )
}

export default CategoriesContainer
