import { useEffect, useState } from 'react'
import './App.css'

const emptyForm = {
  name: '',
  category: '',
  price: '',
  stock: '',
  description: '',
}

const icon = {
  box: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  ),
  dollar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  refresh: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <polyline points="1 20 1 14 7 14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  alert: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  edit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
    </svg>
  ),
}

let toastId = 0

function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-stack">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-icon">
            {t.type === 'success' ? icon.check : icon.x}
          </span>
          <p>{t.message}</p>
          <button className="toast-close" onClick={() => removeToast(t.id)}>
            {icon.x}
          </button>
        </div>
      ))}
    </div>
  )
}

function DeleteModal({ productName, onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">{icon.trash}</div>
        <h3>Eliminar producto</h3>
        <p>
          ¿Seguro que quieres eliminar <strong>{productName}</strong>?{' '}
          Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button className="secondary-button" onClick={onCancel}>
            Cancelar
          </button>
          <button className="danger-button" onClick={onConfirm}>
            {icon.trash} Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <article className="product-item skeleton-item">
      <div className="product-topbar">
        <div className="skeleton skeleton-pill" />
        <div className="skeleton skeleton-pill" style={{ width: 60 }} />
      </div>
      <div className="skeleton skeleton-line" style={{ width: '55%' }} />
      <div className="skeleton skeleton-line" style={{ width: '85%' }} />
      <div className="product-footer">
        <div className="skeleton skeleton-line" style={{ width: '28%' }} />
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="skeleton skeleton-btn" />
          <div className="skeleton skeleton-btn" style={{ width: 42 }} />
        </div>
      </div>
    </article>
  )
}

const LOW_STOCK = 5

function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [toasts, setToasts] = useState([])
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  function addToast(message, type = 'success') {
    const id = ++toastId
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => removeToast(id), 4000)
  }

  function removeToast(id) {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  async function loadProducts() {
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      if (!res.ok) throw new Error('No se pudieron cargar los productos.')
      setProducts(await res.json())
    } catch (err) {
      addToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description.trim(),
    }

    const url = editingId ? `/api/products/${editingId}` : '/api/products'
    const method = editingId ? 'PUT' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('No se pudo guardar el producto.')
      await loadProducts()
      addToast(editingId ? 'Producto actualizado.' : 'Producto creado correctamente.')
      resetForm()
    } catch (err) {
      addToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  function handleEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
    })
    document.querySelector('.editor-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    const { id, name } = deleteTarget
    setDeleteTarget(null)
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('No se pudo eliminar el producto.')
      await loadProducts()
      if (editingId === id) resetForm()
      addToast(`"${name}" eliminado.`)
    } catch (err) {
      addToast(err.message, 'error')
    }
  }

  const filtered = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === 'price') return Number(b.price) - Number(a.price)
      if (sortBy === 'stock') return b.stock - a.stock
      return a.name.localeCompare(b.name)
    })

  const totalStock = products.reduce((s, p) => s + p.stock, 0)
  const inventoryValue = products.reduce((s, p) => s + Number(p.price) * p.stock, 0)
  const categories = new Set(products.map((p) => p.category)).size
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK).length

  const metrics = [
    { icon: icon.box, label: 'Productos', value: products.length, sub: 'Registros en base de datos' },
    { icon: icon.layers, label: 'Stock total', value: totalStock, sub: 'Unidades en inventario' },
    { icon: icon.tag, label: 'Categorías', value: categories, sub: 'Familias activas' },
    {
      icon: icon.dollar,
      label: 'Valor inventario',
      value: `$${inventoryValue.toFixed(2)}`,
      sub: 'Estimado precio × stock',
    },
  ]

  return (
    <>
      <Toast toasts={toasts} removeToast={removeToast} />

      {deleteTarget && (
        <DeleteModal
          productName={deleteTarget.name}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <main className="app-shell">
        {/* ── Hero ── */}
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Inventario inteligente</p>
            <h1>Tu catálogo, tus movimientos, todo en un lugar.</h1>
            <p className="hero-text">
              Administra productos con una vista moderna, rápida y pensada para trabajar
              cómodo desde desktop o móvil.
            </p>
            {lowStockCount > 0 && (
              <div className="low-stock-alert">
                {icon.alert}
                <span>
                  {lowStockCount} producto{lowStockCount > 1 ? 's' : ''} con stock bajo
                  (≤ {LOW_STOCK} u.)
                </span>
              </div>
            )}
          </div>

          <div className="hero-metrics">
            {metrics.map((m) => (
              <article key={m.label} className="metric-card">
                <div className="metric-icon">{m.icon}</div>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
                <small>{m.sub}</small>
              </article>
            ))}
          </div>
        </section>

        {/* ── Workspace ── */}
        <section className="workspace-grid">
          {/* Form */}
          <form className="editor-card" onSubmit={handleSubmit}>
            <div className="section-heading">
              <div>
                <p className="section-kicker">Editor</p>
                <h2>{editingId ? 'Actualizar producto' : 'Nuevo producto'}</h2>
              </div>
              {editingId && (
                <button className="ghost-button" type="button" onClick={resetForm}>
                  {icon.x}
                </button>
              )}
            </div>

            <label>
              Nombre
              <input
                name="name"
                placeholder="Ej. Café Santo Domingo"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Categoría
              <input
                name="category"
                placeholder="Ej. Bebidas"
                value={form.category}
                onChange={handleChange}
                required
              />
            </label>

            <div className="field-row">
              <label>
                Precio
                <div className="input-prefix-wrap">
                  <span className="input-prefix">$</span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="has-prefix"
                  />
                </div>
              </label>

              <label>
                Stock
                <input
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label>
              Descripción
              <textarea
                name="description"
                rows="4"
                placeholder="Descripción breve del producto..."
                value={form.description}
                onChange={handleChange}
              />
            </label>

            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? (
                <><span className="spinner" /> Guardando...</>
              ) : editingId ? (
                <>{icon.edit} Guardar cambios</>
              ) : (
                'Crear producto'
              )}
            </button>
          </form>

          {/* List */}
          <section className="list-card">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Catálogo</p>
                <h2>Productos</h2>
              </div>
              <button className="icon-button" type="button" onClick={loadProducts} title="Recargar">
                {icon.refresh}
              </button>
            </div>

            <div className="list-controls">
              <div className="search-wrap">
                <span className="search-icon">{icon.search}</span>
                <input
                  className="search-input"
                  type="search"
                  placeholder="Buscar por nombre o categoría..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Nombre A–Z</option>
                <option value="price">Mayor precio</option>
                <option value="stock">Mayor stock</option>
              </select>
            </div>

            {loading ? (
              <div className="product-list">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">{search ? icon.search : icon.box}</div>
                <strong>{search ? 'Sin resultados' : 'No hay productos todavía'}</strong>
                <p>
                  {search
                    ? `Ningún producto coincide con "${search}".`
                    : 'Crea el primero desde el panel de la izquierda.'}
                </p>
              </div>
            ) : (
              <div className="product-list">
                {filtered.map((product) => (
                  <article
                    key={product.id}
                    className={`product-item${editingId === product.id ? ' is-editing' : ''}`}
                  >
                    <div className="product-topbar">
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span className="category-pill">{product.category}</span>
                        {product.stock === 0 && (
                          <span className="out-of-stock-pill">Sin stock</span>
                        )}
                        {product.stock > 0 && product.stock <= LOW_STOCK && (
                          <span className="low-stock-pill">Stock bajo</span>
                        )}
                      </div>
                      <span className="stock-pill">{product.stock} u.</span>
                    </div>

                    <div className="product-main">
                      <h3>{product.name}</h3>
                      {product.description && (
                        <p className="description">{product.description}</p>
                      )}
                    </div>

                    <div className="product-footer">
                      <div className="price-block">
                        <span>Precio</span>
                        <strong>${Number(product.price).toFixed(2)}</strong>
                      </div>
                      <div className="actions">
                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() => handleEdit(product)}
                        >
                          {icon.edit} Editar
                        </button>
                        <button
                          type="button"
                          className="danger-button"
                          onClick={() => setDeleteTarget({ id: product.id, name: product.name })}
                        >
                          {icon.trash}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {!loading && filtered.length > 0 && (
              <p className="list-count">
                {filtered.length} de {products.length} producto
                {products.length !== 1 ? 's' : ''}
              </p>
            )}
          </section>
        </section>
      </main>
    </>
  )
}

export default App
