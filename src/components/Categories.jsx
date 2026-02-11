import { NavLink } from 'react-router-dom'
import { useCategories } from '../hooks/useCategories'

function Categories() {
  const { data: categories, isLoading, isError } = useCategories(4)

  if (isLoading) {
    return <p className="text-center py-10">Loading categories...</p>
  }

  if (isError) {
    return <p className="text-center py-10 text-red-500">Failed to load categories</p>
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="mb-10 text-center text-3xl font-extrabold">
          Shop by Category
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="absolute bottom-4 left-4 text-white font-bold">
                {cat.name}
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
